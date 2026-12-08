# Styx

Styx turns photographs into animated, full-screen particle portraits. It samples image luminance into thousands of particles, then animates them into a portrait on an HTML canvas.

Photographs are processed locally in your browser and are not sent to a server.

## Features

- JPG and PNG image input, up to 18 MB
- Full-screen particle portrait with a left-to-right formation animation
- Per-image luminance normalization to preserve detail in dark and bright areas
- Adjustable particle density, size, and animation speed
- Gentle cursor interaction and a regenerate action
- PNG export
- Responsive controls that can be hidden while viewing the portrait

## Requirements

- Node.js 18 or newer
- npm

## Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/SaiDhanushKumar/canvas-.git
cd canvas-
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Using Styx

1. Select **Choose a photograph** and pick a JPG or PNG image.
2. The image is sampled and reconstructed as animated particles.
3. Use the sliders button in the header to show or hide the controls.
4. Adjust density, particle size, or animation speed. Regenerate to replay the formation.
5. Select the download button to save the canvas as a PNG.

## How It Works

1. The selected file is validated and opened as a browser image; it is not uploaded.
2. The image is scaled to the viewport and drawn to an offscreen canvas.
3. A luminance histogram is used to normalize contrast. Samples are selected with deterministic dithering, with a cap to keep rendering responsive.
4. Most particles are cached in an offscreen layer. A smaller moving set forms in a left-to-right sweep, floats subtly, and responds to the cursor.
5. The visible canvas can be exported directly as a PNG.

## Create the Project From Scratch

To scaffold the same kind of React app with Vite:

```bash
npm create vite@latest styx -- --template react
cd styx
npm install
npm install lucide-react
npm run dev
```

Then add the Styx app components and styles to `src/`, and update the root `index.html` with the page metadata and fonts. In this repository, `src/App.jsx` contains upload handling, particle generation, animation, and controls; `src/styles.css` defines the full-screen responsive interface; `src/main.jsx` mounts the React app.

## Project Structure

```text
.
|-- index.html
|-- package.json
|-- src/
|   |-- App.jsx
|   |-- main.jsx
|   `-- styles.css
`-- README.md
```

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Serve the production build locally
```

## Stack

- React 18 and Vite 6
- JavaScript and the HTML Canvas API
- `requestAnimationFrame` for animation
- Lucide React for interface icons

## Output

The requested output screenshot is not available as a local file in this checkout, so it cannot be embedded in the README yet. Add it as `docs/images/styx-output.png` and reference it here to display it on GitHub.
