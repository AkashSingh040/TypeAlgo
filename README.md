# TypeAlgo

Simple React (Vite) app: pick a classic algorithm, retype its C++ snippet, and see time, accuracy, and WPM. All metrics are computed in plain JavaScript (no typing-test libraries, no APIs).

Main UI logic lives in `src/App.jsx`. `src/App.js` re-exports it so you can keep `import App from './App.js'` (Vite expects the `.jsx` extension for files that contain JSX).

## Run locally

```bash
cd TypeAlgo
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```
# TypeAlgo
