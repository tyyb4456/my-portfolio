import { useCallback, useState } from 'react'
import ServicePanel from './ServicePanel'
import Reveal from './Reveal'

const services = [
  {
    title: 'ML & Deep Learning',
    desc: 'End-to-end ML pipelines, computer vision, and deep learning models for real-world problems.',
    sub: 'Ask me about ML projects',
    icon: (
      <svg className="h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M4 4h16v12H4z" /><path d="M8 20h8" /><path d="M10 16h4" />
      </svg>
    ),
  },
  {
    title: 'LLM & RAG Systems',
    desc: 'Retrieval-augmented generation pipelines, document Q&A, and LangChain-powered AI apps.',
    sub: 'Inquire about LLM development',
    icon: (
      <svg className="h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M4 20h16M4 4l7.5 7.5" /><path d="M14.5 12.5l5 5" />
      </svg>
    ),
  },
  {
    title: 'Full-Stack AI Apps',
    desc: 'Production-ready web applications powered by AI — React frontend, FastAPI backend, deployed on cloud.',
    sub: 'Learn about full-stack AI',
    icon: (
      <svg className="h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 12c2.5 0 4.5-2 4.5-4.5S14.5 3 12 3 7.5 5 7.5 7.5 9.5 12 12 12zM19 21v-2c0-2.5-5-3.9-7-4s-7 1.5-7 4v2" />
        <path d="M15 9h6v6" />
      </svg>
    ),
  },
]

export default function Services() {
  const [selectedService, setSelectedService] = useState(null)
  const closePanel = useCallback(() => setSelectedService(null), [])

  return (
    <>
      <section id="services" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">

          <Reveal variant="up" className="mb-14 text-center">
            <h2 className="text-4xl md:text-5xl font-black mb-5 tracking-tight text-cream">
              My Services
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              From training deep learning models to deploying full-stack AI systems, I build end-to-end
              solutions that work in production, not just in notebooks.
            </p>
            <a
              href="mailto:igntayyab@gmail.com"
              className="clay-btn clay-btn-primary mt-7 px-7 py-3 text-sm"
            >
              Contact me
            </a>
          </Reveal>

          <Reveal variant="up" delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="clay clay-hover p-7 group flex flex-col h-full"
                >
                  <div className="clay-tile w-16 h-16 mb-5">{service.icon}</div>
                  <h3 className="text-xl font-extrabold mb-2 text-cream">{service.title}</h3>
                  <p className="text-muted mb-4 flex-1 leading-relaxed">{service.desc}</p>
                  <p className="text-sm text-accent font-bold mb-4">{service.sub}</p>
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-cream-soft hover:text-accent text-sm font-extrabold w-fit"
                  >
                    Read more
                  </button>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </section>

      <ServicePanel service={selectedService} onClose={closePanel} />
    </>
  )
}
