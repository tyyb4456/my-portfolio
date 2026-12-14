import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

// A small feed-forward network laid out as concentric rings around the
// portrait. Signals run from the inner ring outwards. All sizes are in
// "portrait heights", so the net scales with the photo.
const RINGS = [
  { count: 10, radius: 0.35 },
  { count: 14, radius: 0.41 },
  { count: 18, radius: 0.475 },
]
const LINKS = 3 // each node feeds its nearest few nodes in the next ring
const PULSES = 26
const TILT = 0.23 // radians; low in front of the chest, high behind the head
const CENTER_Y = 0.61 // ring centre, measured down from the top of the photo
const DRIFT = 7 // px the portrait moves with the pointer

const PALETTE = {
  dark: { node: '#34d399', edge: '#a6a199', pulse: '#d1fae5', fog: '#121210', edgeOpacity: 0.3 },
  light: { node: '#047857', edge: '#5f8f7d', pulse: '#059669', fog: '#eceae3', edgeOpacity: 0.75 },
}

// Deterministic jitter, so the layout is identical on every visit.
const jitter = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return (s - Math.floor(s)) * 2 - 1
}

function buildNetwork() {
  const nodes = []
  const rings = RINGS.map(({ count, radius }, ri) =>
    Array.from({ length: count }, (_, i) => {
      const id = nodes.length
      const angle = ((i + jitter(id + 1) * 0.22) / count) * Math.PI * 2 + ri * 0.4
      const r = radius + jitter(id + 40) * 0.018
      nodes.push(new THREE.Vector3(Math.cos(angle) * r, jitter(id + 80) * 0.03, Math.sin(angle) * r))
      return id
    })
  )

  const edges = []
  const outgoing = nodes.map(() => [])
  for (let r = 0; r < rings.length - 1; r++) {
    for (const a of rings[r]) {
      const nearest = [...rings[r + 1]]
        .sort((m, n) => nodes[a].distanceTo(nodes[m]) - nodes[a].distanceTo(nodes[n]))
        .slice(0, LINKS)
      for (const b of nearest) {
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

  return { nodes, edges, outgoing, inputs: rings[0], linePositions }
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function Network({ colors, animate, pointer, portraitRef }) {
  const net = useMemo(buildNetwork, [])
  const texture = useLoader(THREE.TextureLoader, portraitRef.current.src)
  const { size, viewport, invalidate } = useThree()
  const unit = viewport.height / size.height // world units per CSS pixel at z = 0

  const root = useRef()
  const tilt = useRef()
  const spin = useRef()
  const occluder = useRef()
  const nodeMesh = useRef()
  const pulseMesh = useRef()
  const drift = useRef({ x: 0, y: 0 })
  const occluderHome = useRef({ x: 0, y: 0 })
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const activation = useMemo(() => new Float32Array(net.nodes.length), [net])
  const pulses = useRef(null)

  const layoutNodes = () => {
    net.nodes.forEach((p, i) => {
      dummy.position.copy(p)
      dummy.scale.setScalar(1 + activation[i] * 0.7)
      dummy.updateMatrix()
      nodeMesh.current.setMatrixAt(i, dummy.matrix)
    })
    nodeMesh.current.instanceMatrix.needsUpdate = true
  }

  const layoutPulses = () => {
    pulses.current.forEach((pl, i) => {
      const [a, b] = net.edges[pl.edge]
      dummy.position.lerpVectors(net.nodes[a], net.nodes[b], pl.t)
      dummy.scale.setScalar(1)
      dummy.updateMatrix()
      pulseMesh.current.setMatrixAt(i, dummy.matrix)
    })
    pulseMesh.current.instanceMatrix.needsUpdate = true
  }

  useLayoutEffect(() => {
    // Spread signals over the whole net so it is already running on arrival.
    pulses.current = Array.from({ length: PULSES }, () => ({
      edge: Math.floor(Math.random() * net.edges.length),
      t: Math.random(),
      speed: 0.4 + Math.random() * 0.45,
    }))
    layoutNodes()
    layoutPulses()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Line the 3D scene up with the <img> on the page.
  useLayoutEffect(() => {
    const img = portraitRef.current
    const h = img.offsetHeight
    const cx = (img.offsetLeft + img.offsetWidth / 2 - size.width / 2) * unit
    const top = (size.height / 2 - img.offsetTop) * unit

    occluderHome.current = { x: cx, y: top - (h / 2) * unit }
    occluder.current.position.set(cx, occluderHome.current.y, 0)
    occluder.current.scale.set(img.offsetWidth * unit, h * unit, 1)
    root.current.position.set(0, top - h * CENTER_Y * unit, 0)
    root.current.scale.setScalar(h * unit)
    invalidate()
  }, [portraitRef, size, unit, invalidate])

  useFrame((state, delta) => {
    if (!animate) return
    const dt = Math.min(delta, 0.05)

    // Forward pass: move signals, light up the node they reach, hop on.
    for (const pl of pulses.current) {
      pl.t += dt * pl.speed
      if (pl.t >= 1) {
        const target = net.edges[pl.edge][1]
        activation[target] = 1
        const next = net.outgoing[target]
        pl.edge = next.length ? pick(next) : pick(net.outgoing[pick(net.inputs)])
        pl.t = 0
      }
    }
    for (let i = 0; i < activation.length; i++) activation[i] *= Math.exp(-dt * 3)
    layoutNodes()
    layoutPulses()

    spin.current.rotation.y += dt * 0.07

    // The ring leans with the pointer; the portrait shifts a few pixels with it.
    const ease = 1 - Math.exp(-dt * 4)
    const { x, y } = pointer.current
    tilt.current.rotation.x += (TILT + y * 0.06 - tilt.current.rotation.x) * ease
    tilt.current.rotation.z += (-x * 0.07 - tilt.current.rotation.z) * ease

    const d = drift.current
    d.x += (x * DRIFT - d.x) * ease
    d.y += (y * DRIFT * 0.4 - d.y) * ease
    portraitRef.current.style.transform = `translate3d(${d.x.toFixed(2)}px, ${d.y.toFixed(2)}px, 0)`
    occluder.current.position.x = occluderHome.current.x + d.x * unit
    occluder.current.position.y = occluderHome.current.y - d.y * unit
  })

  return (
    <>
      {/* Invisible cutout of the portrait. It only writes depth, so whatever
          passes behind the person is hidden and the sharp <img> shows through. */}
      <mesh ref={occluder} renderOrder={-1}>
        <planeGeometry />
        <meshBasicMaterial map={texture} alphaTest={0.5} colorWrite={false} />
      </mesh>

      <group ref={root}>
        <group ref={tilt} rotation={[TILT, 0, 0]}>
          <group ref={spin}>
            <lineSegments>
              <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[net.linePositions, 3]} />
              </bufferGeometry>
              <lineBasicMaterial color={colors.edge} transparent opacity={colors.edgeOpacity} depthWrite={false} />
            </lineSegments>

            <instancedMesh ref={nodeMesh} args={[undefined, undefined, net.nodes.length]} frustumCulled={false}>
              <sphereGeometry args={[0.0078, 24, 24]} />
              <meshStandardMaterial
                color={colors.node}
                emissive={colors.node}
                emissiveIntensity={0.4}
                roughness={0.4}
              />
            </instancedMesh>

            <instancedMesh ref={pulseMesh} args={[undefined, undefined, PULSES]} frustumCulled={false}>
              <sphereGeometry args={[0.0038, 12, 12]} />
              <meshBasicMaterial color={colors.pulse} toneMapped={false} />
            </instancedMesh>
          </group>
        </group>
      </group>
    </>
  )
}

export default function HeroScene({ theme = 'dark', active = true, reduceMotion = false, portraitRef }) {
  const colors = PALETTE[theme] ?? PALETTE.dark
  const pointer = useRef({ x: 0, y: 0 })

  // Track the pointer across the whole window, not just the canvas.
  useEffect(() => {
    if (reduceMotion) return
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduceMotion])

  return (
    <Canvas
      camera={{ position: [0, 0, 14], fov: 28 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduceMotion ? 'demand' : active ? 'always' : 'never'}
    >
      {/* Far side of the ring fades into the page */}
      <fog attach="fog" args={[colors.fog, 12, 23]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 8]} intensity={2.2} />
      <Network colors={colors} animate={!reduceMotion} pointer={pointer} portraitRef={portraitRef} />
    </Canvas>
  )
}
