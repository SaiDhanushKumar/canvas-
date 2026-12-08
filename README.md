# Styx

Styx turns photographs into animated, full-screen particle portraits. Images are processed in the browser with the Canvas API; they are not uploaded to a server.

## Getting Started

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Use

1. Choose a JPG or PNG photograph (up to 18 MB).
2. Watch the particles sweep across and form the portrait.
3. Use the sliders control in the header to show or hide portrait settings.
4. Adjust particle density, size, and animation speed, or regenerate the portrait.
5. Download the result as a PNG.

The portrait uses luminance-normalized particle sampling to retain facial details. Cursor movement gently repels nearby animated particles.

## Scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
```

## Stack

- React 18
- Vite 6
- HTML Canvas API and requestAnimationFrame
- Lucide React icons
