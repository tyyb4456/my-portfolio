import { useRef, useState } from 'react'
import useModal from '../hooks/useModal'
import { achievements, experience, profile, projects, skillGroups } from '../data'

const TABS = ['experience', 'projects', 'skills', 'achievements']

export default function ProfilePanel({ open, onClose }) {
  const { rendered, shown, panelRef } = useModal(open, onClose)
  const [activeTab, setActiveTab] = useState('experience')
  const tabRefs = useRef({})

  if (!rendered) return null

  const onTabKey = (e) => {
    const i = TABS.indexOf(activeTab)
    let next = null
    if (e.key === 'ArrowRight') next = TABS[(i + 1) % TABS.length]
    if (e.key === 'ArrowLeft') next = TABS[(i - 1 + TABS.length) % TABS.length]
    if (e.key === 'Home') next = TABS[0]
    if (e.key === 'End') next = TABS[TABS.length - 1]
    if (!next) return
    e.preventDefault()
    setActiveTab(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="fixed inset-0 z-[100] flex">
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-400 ${shown ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
        tabIndex={-1}
        className={`relative ml-auto w-full max-w-3xl h-full bg-[var(--panel-bg)] border-l border-[var(--line)] shadow-[var(--panel-shadow)] flex flex-col outline-none transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${shown ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 pt-6 pb-6 border-b border-[var(--line)] shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="profile-title" className="text-3xl font-black text-cream tracking-tight">{profile.name}</h2>
              <p className="text-muted text-sm mt-1">
                {profile.role} · {profile.education.degree}, {profile.education.short} ({profile.education.years}) · CGPA {profile.education.cgpa}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile"
              className="clay-tile w-9 h-9 rounded-full text-muted hover:text-cream shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-sm font-bold">
            <a href={`mailto:${profile.email}`} className="text-muted hover:text-accent transition-colors">{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-muted hover:text-accent transition-colors">{profile.phone}</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">LinkedIn</a>
          </div>
        </div>

        {/* Tabs */}
        <div role="tablist" aria-label="Profile sections" className="flex border-b border-[var(--line)] px-6 sm:px-8 shrink-0 overflow-x-auto" onKeyDown={onTabKey}>
          {TABS.map((tab) => {
            const selected = activeTab === tab
            return (
              <button
                key={tab}
                ref={(el) => { tabRefs.current[tab] = el }}
                type="button"
                role="tab"
                id={`tab-${tab}`}
                aria-selected={selected}
                aria-controls={`tabpanel-${tab}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab)}
                className={`py-3 mr-6 text-sm font-bold capitalize whitespace-nowrap transition-colors duration-200 border-b-2 ${
                  selected ? 'text-accent border-accent' : 'text-muted border-transparent hover:text-cream'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div
          role="tabpanel"
          id={`tabpanel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          tabIndex={0}
          className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 outline-none"
        >
          {activeTab === 'experience' && experience.map((job) => (
            <div key={job.role}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-cream font-extrabold">{job.role}</h3>
                  <p className="text-muted text-sm mt-0.5">{job.company}</p>
                </div>
                <span className="text-accent text-sm font-bold shrink-0">{job.period}</span>
              </div>
              <ul className="space-y-3 list-disc pl-5 marker:text-accent">
                {job.points.map((pt) => (
                  <li key={pt} className="text-sm text-muted leading-relaxed pl-1">{pt}</li>
                ))}
              </ul>
            </div>
          ))}

          {activeTab === 'projects' && (
            <ul className="space-y-4">
              {projects.map((p) => (
                <li key={p.id} className="clay-sm p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-cream font-extrabold">{p.title}</h3>
                    <span className="text-accent text-sm font-black shrink-0">{p.metric.value}</span>
                  </div>
                  <p className="text-accent text-xs mt-1 font-bold">{p.tech.join(', ')}</p>
                  <p className="text-muted text-sm mt-2 leading-relaxed">{p.desc}</p>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {skillGroups.map((g) => (
                <div key={g.name}>
                  <h3 className="text-accent text-sm mb-3 font-bold">{g.name}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="clay-pill px-3 py-1.5 text-xs text-cream-soft font-bold">{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'achievements' && (
            <ul className="space-y-4">
              {achievements.map((a) => (
                <li key={a.title} className="clay-sm p-5">
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <h3 className="text-cream font-extrabold">{a.title}</h3>
                    <span className="text-accent text-sm font-bold">{a.year}</span>
                  </div>
                  <p className="text-muted text-sm leading-relaxed">{a.desc}</p>
                  {a.url && (
                    <a href={a.url} target="_blank" rel="noreferrer" className="inline-block mt-2 text-sm font-bold text-accent hover:underline">
                      View proof
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-[var(--line)] shrink-0 flex items-center justify-between gap-4">
          <p className="text-muted text-sm">Open to full-time and freelance work</p>
          <a href={`mailto:${profile.email}`} className="clay-btn clay-btn-primary px-5 py-2.5 text-sm shrink-0">
            Email me
          </a>
        </div>
      </div>
    </div>
  )
}
