import Reveal from './Reveal'
import useTilt from '../hooks/useTilt'
import { profile } from '../data'

export default function About() {
  const photoTilt = useTilt(8)

  return (
    <section id="about" className="relative px-6 md:px-16 py-24 overflow-hidden scroll-mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 items-center">

        <Reveal variant="left" className="md:col-span-3">
          <h2 className="text-4xl md:text-5xl font-black mb-7 tracking-tight text-cream">About</h2>
          <div className="space-y-5 text-muted leading-relaxed text-[1.05rem]">
            <p>
              I'm an IT undergraduate at {profile.education.school} in Multan, graduating in 2026.
              Most of my time goes into two kinds of work: training models on messy real-world data,
              and building LLM apps that answer questions from documents.
            </p>
            <p>
              I got good at ML on Kaggle, where I reached Master tier. Hackathons taught me to ship:
              I've built six AI prototypes in 24 to 48 hours, and one placed 2nd out of 50+ international teams.
            </p>
            <p>
              My usual stack is Python, PyTorch or TensorFlow, LangChain, FastAPI and React.
              I'm open to full-time roles and freelance projects.
            </p>
          </div>
        </Reveal>

        <Reveal variant="right" delay={150} className="md:col-span-2 flex justify-center">
          <div className="tilt-stage relative">
            <div ref={photoTilt} className="tilt clay-lg p-4">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="288"
                height="320"
                loading="lazy"
                decoding="async"
                className="depth-1 w-64 h-72 md:w-72 md:h-80 object-cover rounded-[2rem]"
              />
            </div>

            <div className="absolute -bottom-5 -left-4 md:-left-8 clay-sm px-4 py-3 animate-float">
              <p className="text-sm font-black text-cream">Kaggle Master</p>
              <p className="text-[11px] text-muted font-bold">since 2024</p>
            </div>
            <div className="absolute -top-5 -right-3 md:-right-6 clay-sm px-4 py-3 animate-float-slow">
              <p className="text-sm font-black text-cream">2nd of 50+</p>
              <p className="text-[11px] text-muted font-bold">Intl. AI hackathon</p>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
