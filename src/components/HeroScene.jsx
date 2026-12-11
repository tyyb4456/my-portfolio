import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

// A small feed-forward network. Each layer is a ring of nodes so the
// net has real depth when it rotates; pulses run input -> output.
const LAYERS = [4, 7, 9, 7, 3]
const LAYER_GAP = 1.45
const PULSES = 34

const PALETTE = {
  dark: { node: '#34d399', edge: '#a6a199', pulse: '#d1fae5', dust: '#7dd3fc', edgeOpacity: 0.16 },
  light: { node: '#047857', edge: '#3a372f', pulse: '#059669', dust: '#0b8fc4', edgeOpacity: 0.14 },
}

function buildNetwork() {
  const nodes = []
  const layers = []
  LAYERS.forEach((count, li) => {
    const x = (li - (LAYERS.length - 1) / 2) * LAYER_GAP
    const r = 0.3 + count * 0.16
    const ids = []
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + li * 0.7
      nodes.push(new THREE.Vector3(x, Math.cos(a) * r, Math.sin(a) * r))
      ids.push(nodes.length - 1)
    }
    layers.push(ids)
  })

  const edges = []
  const outgoing = nodes.map(() => [])
  for (let l = 0; l < layers.length - 1; l++) {
    for (const a of layers[l]) {
      for (const b of layers[l + 1]) {
        outgoing[a].push(edges.length)
        edges.push([a, b])
      }
    }
  }

  const linePositions = new Float32Array(edges.length * 6)
  edges.forEach(([a, b], i) => {
    nodes[a].toArray(linePositions, i * 6)
    nodes[b].toArray(linePositions, i * 6 + 3)
  })

  return { nodes, edges, outgoing, inputs: layers[0], linePositions }
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function Network({ colors, animate, pointer }) {
  const net = useMemo(buildNetwork, [])
  const group = useRef()
  const nodeMesh = useRef()
  const pulseMesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const tmp = useMemo(() => new THREE.Vector3(), [])

  const activation = useMemo(() => new Float32Array(net.nodes.length), [net])
  const pulses = useMemo(
    () =>
      Array.from({ length: PULSES }, () => {
        // Start pulses spread across the whole net so it looks busy at once.
        const edge = Math.floor(Math.random() * net.edges.length)
        return { edge, t: Math.random(), speed: 0.55 + Math.random() * 0.6 }
      }),
    [net]
  )

  const dust = useMemo(() => {
    const p = new Float32Array(700 * 3)
    for (let i = 0; i < 700; i++) {
      const r = 3.2 + Math.random() * 3.5
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      p[i * 3] = r * Math.sin(ph) * Math.cos(th)
      p[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7
      p[i * 3 + 2] = r * Math.cos(ph)
    }
    return p
  }, [])

  // Lay out nodes once (and on every frame while animating).
  const layoutNodes = () => {
    net.nodes.forEach((p, i) => {
      dummy.position.copy(p)
      dummy.scale.setScalar(1 + activation[i] * 0.9)
      dummy.updateMatrix()
      nodeMesh.current.setMatrixAt(i, dummy.matrix)
    })
    nodeMesh.current.instanceMatrix.needsUpdate = true
  }

  const layoutPulses = () => {
    pulses.forEach((pl, i) => {
      const [a, b] = net.edges[pl.edge]
      tmp.lerpVectors(net.nodes[a], net.nodes[b], pl.t)
      dummy.position.copy(tmp)
      dummy.scale.setScalar(1)
      dummy.updateMatrix()
      pulseMesh.current.setMatrixAt(i, dummy.matrix)
    })
    pulseMesh.current.instanceMatrix.needsUpdate = true
  }

  useEffect(() => {
    layoutNodes()
    layoutPulses()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFrame((state, delta) => {
    if (!animate) return
    const dt = Math.min(delta, 0.05)

    // Forward pass: move pulses, light up the node they reach, hop on.
    for (const pl of pulses) {
      pl.t += dt * pl.speed
      if (pl.t >= 1) {
        const target = net.edges[pl.edge][1]
        activation[target] = 1
        const next = net.outgoing[target]
        pl.edge = next.length ? pick(next) : pick(net.outgoing[pick(net.inputs)])
        pl.t = 0
      }
    }
    for (let i = 0; i < activation.length; i++) activation[i] *= Math.exp(-dt * 3.2)

    layoutNodes()
    layoutPulses()

    // Pointer + scroll steer the whole net; slow idle sway on top.
    const g = group.current
    const time = state.clock.elapsedTime
    const scroll = window.scrollY / window.innerHeight
    const targetY = pointer.current.x * 0.55 + scroll * 1.2 + Math.sin(time * 0.25) * 0.25 - 0.35
    const targetX = -pointer.current.y * 0.35 + 0.18
    g.rotation.y += (targetY - g.rotation.y) * 0.05
    g.rotation.x += (targetX - g.rotation.x) * 0.05
    g.position.y = Math.sin(time * 0.6) * 0.08
  })

  return (
    <group ref={group} rotation={[0.18, -0.35, 0]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={colors.edge} transparent opacity={colors.edgeOpacity} depthWrite={false} />
      </lineSegments>

      <instancedMesh ref={nodeMesh} args={[undefined, undefined, net.nodes.length]}>
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshStandardMaterial
          color={colors.node}
          emissive={colors.node}
          emissiveIntensity={0.55}
          roughness={0.35}
          metalness={0.1}
        />
      </instancedMesh>

      <instancedMesh ref={pulseMesh} args={[undefined, undefined, PULSES]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color={colors.pulse} toneMapped={false} />
      </instancedMesh>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial color={colors.dust} size={0.022} transparent opacity={0.45} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  )
}

export default function HeroScene({ theme = 'dark', active = true, reduceMotion = false }) {
  const colors = PALETTE[theme] ?? PALETTE.dark
  const pointer = useRef({ x: 0, y: 0 })

  // Track the pointer across the whole window, not just the canvas.
  useEffect(() => {
    if (reduceMotion) return
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduceMotion])

  return (
    <Canvas
      camera={{ position: [0, 0, 9.4], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduceMotion ? 'demand' : active ? 'always' : 'never'}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 5, 6]} intensity={40} />
      <pointLight position={[-5, -3, 2]} intensity={12} color={colors.dust} />
      <Network colors={colors} animate={!reduceMotion} pointer={pointer} />
    </Canvas>
  )
}
