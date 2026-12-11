import Reveal from './Reveal'
import { services } from '../data'

export default function Services() {
  return (
    <section id="services" className="relative py-24 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">

        <Reveal variant="up" className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-cream">What I can build for you</h2>
          <p className="mt-4 text-muted max-w-xl leading-relaxed">
            Available for freelance work. Each of these is something I've already built for myself or a client.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Reveal key={service.title} variant="up" delay={i * 90}>
              <div className="clay p-7 h-full flex flex-col">
                <p className="text-xs font-black text-accent">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-2xl font-black text-cream">{service.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{service.desc}</p>
                <ul className="mt-6 space-y-2.5 border-t border-[var(--line)] pt-5">
                  {service.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm font-semibold text-cream-soft">
                      <svg className="w-4 h-4 mt-0.5 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}
