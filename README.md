# AETHER — Interactive 3D UI

A small, self-contained React + Three.js experience exploring an editorial interface around a living 3D object.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Interactions

- Drag the main object to rotate it.
- Move the pointer around the scene to create a subtle parallax response.
- Switch between Aether, Solar, and Moss material palettes.
- Select a study card to apply its palette to the hero object.
- Use the navigation and section links to move through the page.

## Implementation

- React + TypeScript + Vite.
- Three.js WebGL scene with a procedural vertex / fragment shader.
- Orbit rings, wireframe shell, and particle field generated in code.
- Responsive layout with keyboard focus styles and reduced-motion support.
- WebGL fallback for browsers where GPU rendering is unavailable.

No backend, API keys, Spline project, or external 3D assets are required. Google Fonts are loaded from Google Fonts; system fallbacks are provided.
