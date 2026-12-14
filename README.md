# Tayyab Hussain, portfolio

Personal site for Tayyab Hussain, AI engineer (ML, RAG / LLM apps, full-stack AI).

The hero is a cutout portrait standing inside a live 3D neural network (Three.js through React Three Fiber).
The network passes behind the head and in front of the chest, and leans with your mouse.

## Stack

- React 19 + Vite
- Tailwind CSS v4 (clay-style surfaces in `src/index.css`, light and dark themes)
- three.js + @react-three/fiber for the hero scene (lazy-loaded, paused off-screen, static under reduced motion)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Editing content

All text lives in **`src/data.js`**: profile, projects, skills, services, experience and achievements.
Every section and the profile panel read from it.

To link a project, set its `url`. To link proof for an achievement (Kaggle profile, certificate), set its `url`.
The button only appears once a link is set.

## Structure

```
src/
  data.js               all site content
  hooks/
    useModal.js         focus trap, scroll lock, exit animation for dialogs
    useTilt.js          pointer-driven 3D card tilt
    useTheme.js         current light/dark theme
  components/
    Hero.jsx            intro, portrait and 3D scene
    HeroScene.jsx       the neural network around the portrait (three.js)
    Projects.jsx        stacked, tilting project cards
    About.jsx, Skills.jsx, Services.jsx, Contact.jsx, Footer.jsx
    ProfilePanel.jsx    slide-over with experience, projects, skills, achievements
```
