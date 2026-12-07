import Reveal from './Reveal'

const skills = [
  { name: 'Python',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',         invert: false },
  { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', invert: false },
  { name: 'PyTorch',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',       invert: false },
  { name: 'React',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',           invert: false },
  { name: 'FastAPI',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',       invert: false },
  { name: 'Docker',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',         invert: false },
  { name: 'Azure',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',           invert: false },
  { name: 'GitHub',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',         invert: true  },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', invert: false },
  { name: 'C++',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',   invert: false },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6 md:px-16">
      <div className="relative max-w-6xl mx-auto">

        <Reveal variant="up" className="text-center mb-14">
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-cream">
            My Skills
          </h2>
        </Reveal>

        <Reveal variant="up" delay={100}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="clay clay-hover group relative flex flex-col items-center justify-center gap-3 p-6 min-h-[160px]"
              >
                <div className="clay-inset w-16 h-16 rounded-2xl flex items-center justify-center">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    loading="lazy"
                    className={`w-8 h-8 transition-transform duration-300 group-hover:scale-110 ${skill.invert ? 'icon-invert' : ''}`}
                  />
                </div>
                <p className="text-muted text-sm font-extrabold tracking-wide group-hover:text-cream transition-colors duration-300">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
