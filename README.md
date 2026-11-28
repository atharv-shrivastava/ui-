# Saral Form 3D workspace prototype

A standalone UI prototype for the Saral Form application. This repository is the design and interaction sandbox; it is intentionally separate from the production Saral Form application.

## Experience

- Minimal light glassmorphism visual system with warm ivory, sage and soft lavender accents.
- Persistent Three.js ambient scene, floating 3D forms, orbiting geometry and pointer parallax.
- 3D tilt interactions on dashboard metrics, vault cards and application cards.
- Responsive application shell with Overview, Document Vault, My Profile, Smart Autofill, Scan a Form, Applications, Privacy & Security and Settings.
- Profile separates reusable general information from document-specific source facts.
- Smart Autofill prototype shows detected-field mapping, profile/document context, AI reasoning, RAG and regex validation concepts, confidence and human review.
- Scan Form screen has an interactive file picker and a clearly labelled simulated result.
- Local demo state only. No production API, OCR, AI provider, account, or persistent document storage is connected.

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

## Build

\`\`\`bash
npm run build
\`\`\`

Do not merge this UI into the production Saral Form repository until the prototype has been reviewed and approved.
