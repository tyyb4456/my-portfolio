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
  const portraitRef = useRef(null)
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
      <section id="hero" className="hero">
        <div className="hero-light" aria-hidden="true" />

        <div className="hero-id">
          <h1 className="hero-name hero-in font-black text-cream" style={{ '--d': '0ms' }}>
            <span>Tayyab</span> <span>Hussain</span>
          </h1>
          <p className="hero-in mt-2 lg:mt-5 text-sm lg:text-base font-bold text-accent" style={{ '--d': '80ms' }}>
            {profile.role} · {profile.location}
          </p>
        </div>

        {/* Portrait with the neural network running around it */}
        <div ref={sceneRef} className="hero-stage">
          <div className="hero-in absolute inset-0" style={{ '--d': '120ms' }}>
            <img
              ref={portraitRef}
              src={profile.cutout}
              alt={`Portrait of ${profile.name}`}
              width="1200"
              height="1200"
              fetchPriority="high"
              draggable="false"
              className="hero-portrait"
            />
            {webgl && (
              <div className="hero-canvas" aria-hidden="true">
                <SceneBoundary fallback={null}>
                  <Suspense fallback={null}>
                    <HeroScene
                      theme={theme}
                      active={sceneActive}
                      reduceMotion={reduceMotion}
                      portraitRef={portraitRef}
                    />
                  </Suspense>
                </SceneBoundary>
              </div>
            )}
          </div>
        </div>

        <div className="hero-copy">
          <div className="hero-in" style={{ '--d': '240ms' }}>
            <p className="text-muted text-base leading-relaxed text-balance max-w-md mx-auto lg:mx-0">
              I train machine learning models and build LLM apps over private data,
              then deploy them as APIs and web apps.
            </p>
            <div className="mt-6 flex flex-wrap lg:flex-nowrap justify-center lg:justify-start gap-3">
              <a href="#projects" className="clay-btn clay-btn-primary px-5 py-3 text-sm whitespace-nowrap">
                See my work
              </a>
              <button type="button" onClick={() => setPanelOpen(true)} className="clay-btn px-5 py-3 text-sm whitespace-nowrap">
                Full profile
              </button>
            </div>
          </div>

          <ul
            className="hero-in space-y-2 text-sm font-bold text-cream-soft text-balance"
            style={{ '--d': '320ms' }}
          >
            {proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <ProfilePanel open={panelOpen} onClose={closePanel} />
    </>
  )
}
