import { useState } from 'react'
import Reveal from './Reveal'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative px-6 py-24 scroll-mt-20">
      <Reveal variant="up" className="max-w-4xl mx-auto">
        <div className="clay-lg p-8 md:p-14 text-center">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-cream">Get in touch</h2>
          <p className="mt-5 text-muted max-w-lg mx-auto leading-relaxed">
            Hiring, have a project, or just want to talk about ML? Email is the fastest way to reach me.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="clay-btn clay-btn-primary px-8 py-3.5 text-sm">
              {profile.email}
            </a>
            <button type="button" onClick={copyEmail} className="clay-btn px-6 py-3.5 text-sm" aria-live="polite">
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-muted hover:text-accent transition-colors">
              {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
