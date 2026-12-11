import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="px-6 pb-10">
      <div className="max-w-6xl mx-auto border-t border-[var(--line)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-soft">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex items-center gap-6">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-cream transition-colors">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-cream transition-colors">GitHub</a>
          <a href="#hero" className="hover:text-cream transition-colors">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
