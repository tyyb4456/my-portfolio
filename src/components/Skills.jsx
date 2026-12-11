import Reveal from './Reveal'
import { skillGroups } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6 md:px-16 scroll-mt-20">
      <div className="relative max-w-6xl mx-auto">

        <Reveal variant="up" className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-cream">Skills</h2>
          <p className="mt-4 text-muted max-w-xl leading-relaxed">
            Tools I've used in real projects, grouped by what they're for.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {skillGroups.map((group, i) => (
            <Reveal key={group.name} variant="up" delay={i * 80}>
              <div className="clay-sm p-6 h-full">
                <h3 className="text-lg font-extrabold text-cream">{group.name}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="clay-pill px-3 py-1.5 text-sm font-bold text-cream-soft">
                      {item}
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
