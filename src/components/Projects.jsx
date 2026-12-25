import Reveal from './Reveal'
import useTilt from '../hooks/useTilt'
import { profile, projects } from '../data'

function ProjectVisual({ project }) {
  const { metric, pipeline } = project
  return (
    <div className="project-visual clay-inset relative h-full min-h-[240px] md:min-h-[380px] p-7 md:p-9 flex flex-col justify-between">
      <div className="depth-2">
        <p className="text-6xl md:text-7xl font-black text-accent leading-none tracking-tight">{metric.value}</p>
        <p className="mt-3 text-sm font-bold text-muted">{metric.label}</p>
      </div>

      <ol className="depth-1 mt-10 flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Pipeline">
        {pipeline.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="clay-pill px-3 py-1.5 text-xs font-bold text-cream-soft whitespace-nowrap">{step}</span>
            {i < pipeline.length - 1 && (
              <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5l5 5-5 5" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const tiltRef = useTilt(4)
  const reverse = index % 2 === 1

  return (
    <article
      className="tilt-stage md:sticky"
      style={{ top: `calc(6rem + ${index * 1.5}rem)`, zIndex: index + 1 }}
      aria-labelledby={`project-${project.id}`}
    >
      <div ref={tiltRef} className="tilt clay p-3 md:p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <div className={reverse ? 'md:order-2' : ''}>
            <ProjectVisual project={project} />
          </div>

          <div className="depth-1 flex flex-col justify-center p-5 sm:p-7 md:p-8">
            <p className="text-xs font-black text-muted-soft">{String(index + 1).padStart(2, '0')}</p>
            <h3 id={`project-${project.id}`} className="mt-2 text-3xl lg:text-4xl font-black text-cream leading-tight tracking-tight">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm font-bold text-cream-soft">{project.subtitle}</p>
            <p className="mt-5 text-muted leading-relaxed">{project.desc}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech used">
              {project.tech.map((t) => (
                <li key={t} className="text-xs font-bold text-accent px-2.5 py-1 rounded-full border border-[var(--line-strong)]">
                  {t}
                </li>
              ))}
            </ul>

            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer" className="clay-btn mt-7 px-6 py-3 text-sm w-fit">
                View project
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 pb-24 pt-16 scroll-mt-20">
      <Reveal variant="up" className="max-w-6xl mx-auto mb-14 md:mb-16">
        <h2 className="text-5xl md:text-6xl font-black text-cream tracking-tight">Selected work</h2>
        <p className="mt-4 text-muted max-w-xl leading-relaxed">
          Seven things I've built, from an AI field-service platform to image classifiers to an app that runs a small business.
        </p>
      </Reveal>

      <div className="relative max-w-6xl mx-auto space-y-10 md:space-y-20">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-14 text-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="clay-btn px-7 py-3 text-sm">
          More on GitHub
        </a>
      </div>
    </section>
  )
}
