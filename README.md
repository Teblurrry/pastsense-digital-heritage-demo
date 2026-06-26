# PastSense-Inspired Mini Digital Heritage Twin

This is a small portfolio demo for a doctoral researcher application in software engineering / digital twinning / computational archaeology.

## Purpose

The demo shows a simplified digital heritage twin of an archaeological scene. It is not intended as a scientifically accurate reconstruction. It is a proof-of-learning prototype demonstrating:

- Basic 3D scene construction
- Interactive navigation
- Clickable metadata for scene elements
- A reconstruction-state slider
- A simulated remote-sensing / LiDAR point-cloud layer
- A software-engineering explanation of how a digital twin can connect data, model, interaction, and evaluation

## Why it is relevant

The PastSense project focuses on digital twinning methods for illuminating insights in classical archaeology. This mini demo connects software engineering, 3D visualisation, cultural heritage interpretation, and evaluation-ready artefacts.

## Tech stack

- Three.js
- Vite
- JavaScript
- HTML/CSS

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Build for deployment

```bash
npm run build
npm run preview
```

## Suggested improvements

- Replace procedural geometry with a real CC0/Creative Commons cultural heritage 3D model.
- Add imported GLB/GLTF assets.
- Add a small JSON metadata file for artefact provenance.
- Add a qualitative evaluation form for non-technical users.
- Add a second layer showing uncertainty or reconstruction confidence.
- Replace simulated LiDAR points with real photogrammetry/LiDAR data if available.

## Research integrity note

This is a learning demonstration. The reconstructed scene is hypothetical and should not be presented as archaeologically verified evidence.
