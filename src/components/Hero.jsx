import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import ProfilePanel from './ProfilePanel'
import SceneBoundary from './SceneBoundary'
import useTheme from '../hooks/useTheme'
import { profile } from '../data'

const HeroScene = lazy(() => import('./HeroScene'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const proof = [
  'Kaggle Master',
  '2nd of 50+ teams, international AI hackathon',
  `BS IT, ${profile.education.short}`,
]

export default function Hero() {
  const [panelOpen, setPanelOpen] = useState(false)
  const closePanel = useCallback(() => setPanelOpen(false), [])
  const theme = useTheme()
  const sceneRef = useRef(null)
  const [sceneActive, setSceneActive] = useState(true)
  const [webgl] = useState(hasWebGL)
  const [reduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  // Stop rendering the 3D scene while it's scrolled out of view.
  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setSceneActive(e.isIntersecting))
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <section
        id="hero"
        className="relative overflow-hidden min-h-[100svh] flex items-center px-6 pt-32 pb-16"
      >
        <div className="relative z-10 grid md:grid-cols-[1.05fr_1fr] items-center gap-8 md:gap-6 w-full max-w-6xl mx-auto">

          {/* Copy */}
          <div className="text-center md:text-left">
            <p className="hero-in text-sm font-bold text-accent" style={{ '--d': '0ms' }}>
              {profile.role} · {profile.location}
            </p>

            <h1
              className="hero-in mt-4 text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.92] text-cream"
              style={{ '--d': '80ms' }}
            >
              Tayyab<br />Hussain
            </h1>

            <p
              className="hero-in mt-7 text-muted text-base md:text-lg max-w-md mx-auto md:mx-0 leading-relaxed"
              style={{ '--d': '160ms' }}
            >
              I train machine learning models and build LLM apps over private data,
              then deploy them as APIs and web apps.
            </p>

            <ul
              className="hero-in mt-6 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-sm font-bold text-cream-soft"
              style={{ '--d': '240ms' }}
            >
              {proof.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div
              className="hero-in mt-9 flex flex-wrap justify-center md:justify-start gap-4"
              style={{ '--d': '320ms' }}
            >
              <a href="#projects" className="clay-btn clay-btn-primary px-8 py-3.5 text-sm">
                See my work
              </a>
              <button type="button" onClick={() => setPanelOpen(true)} className="clay-btn px-8 py-3.5 text-sm">
                Full profile
              </button>
            </div>
          </div>

          {/* 3D neural network */}
          <div
            ref={sceneRef}
            className="hero-in relative h-[340px] sm:h-[420px] md:h-[560px] -mx-6 md:mx-0"
            style={{ '--d': '200ms' }}
            role="img"
            aria-label="Animated 3D neural network with signals passing from input to output layer"
          >
            {webgl ? (
              <SceneBoundary fallback={<div className="scene-fallback" />}>
                <Suspense fallback={<div className="scene-fallback" />}>
                  <HeroScene theme={theme} active={sceneActive} reduceMotion={reduceMotion} />
                </Suspense>
              </SceneBoundary>
            ) : (
              <div className="scene-fallback" />
            )}
            <p className="absolute bottom-2 left-0 right-0 text-center text-[11px] font-bold text-muted-soft pointer-events-none">
              A tiny neural net running a forward pass.<span className="fine-pointer-only"> Move your mouse.</span>
            </p>
          </div>

        </div>
      </section>

      <ProfilePanel open={panelOpen} onClose={closePanel} />
    </>
  )
}
