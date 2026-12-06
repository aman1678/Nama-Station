# Nama Station

A personal portfolio for Aman Ahmed, built around a clean, space-inspired visual
language. The site introduces Aman, highlights selected software and physics
projects, embeds his resume, and provides a direct contact form.

**Live site:** [nama-station.vercel.app](https://nama-station.vercel.app/)

## Highlights

- Responsive single-page portfolio built with React and Vite
- Project cards for full-stack, simulation, and game development work
- About section covering Aman’s physics background and development interests
- Embedded downloadable resume
- EmailJS-powered contact form
- GitHub, LinkedIn, and Instagram links
- Accessible navigation and reduced-motion support

## Featured projects

- **Gravitational Simulation Engine** - A Newtonian two-body orbit simulation built with Python, NumPy, and Pygame
- **Driew** - A Pakistani drama review platform built with Python, Flask, React, TypeScript, SQLite, and Vercel
- **Cowboy Apocalypse** - A Python and Pygame game project
- **Nama Station** - This React portfolio, deployed with Vercel

## Tech stack

- React 19
- Vite 8
- JavaScript / JSX
- CSS
- EmailJS
- react-icons
- Vercel

## Local development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

Preview the built site locally with:

```bash
npm run preview
```

## Project structure

```text
.
├── public/                 # Public static assets
├── src/
│   ├── assets/             # Images and resume PDF
│   ├── About.jsx
│   ├── App.jsx
│   ├── Card.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Home.jsx
│   ├── Projects.jsx
│   ├── Resume.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

---
Disclaimer: Copilot was used under my supervision in the development of this application.