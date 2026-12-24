# Maharaja S — 3D Developer Portfolio

Personal portfolio of **Maharaja S**, full-stack developer (React, Next.js, Node.js, Spring Boot, FastAPI, React Native).

Live: https://maharaja-3d-portfolio.vercel.app/

## Stack

- React 18 + Vite 4
- Three.js, React Three Fiber and Drei for the 3D studio scene
- Framer Motion for UI and scene transitions
- Tailwind CSS 3 for styling

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Project structure

```
src/
  data/portfolio.js        # All portfolio content (profile, experience, projects, skills)
  components/
    canvas/                # 3D scene: SceneCanvas (lazy-loaded), Scene, Office, Avatar
    sections/              # Page sections: Hero, About, Experience, Projects, Skills, Education, Contact
    layout/Header.jsx      # Fixed navigation and mobile menu
    ui/                    # Shared UI: icons, reveal animation, section heading
  hooks/                   # useActiveSection (scroll-driven scene state), useMediaQuery
public/
  models/, animations/     # Meshopt-compressed glTF assets
  textures/                # Baked room texture and monitor video
  projects/                # Project screenshots (WebP)
  Maharaja-S-Full-Stack-Developer-Resume.pdf
```

Content changes only need `src/data/portfolio.js`. To update the résumé, replace the PDF in `public/` and keep the same filename.

## 3D assets

Models and animations are compressed with [glTF Transform](https://gltf-transform.dev/) (`meshopt`, WebP textures). Drei's `useGLTF` decodes meshopt automatically. The original Blender scene lives in `blender/`.

## Credits

The 3D room and scroll-driven scene concept are based on the open-source R3F portfolio template by Sudeep Acharjee.
