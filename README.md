# Algorithm Studio

Interactive React + Vite playground for visualising sorting, searching, and grid-based pathfinding algorithms with a polished dark UI, GPU-friendly animations, and keyboard-driven controls.

> **Heads-up**: Dependencies such as Tailwind, Zustand, Framer Motion, and Vitest are listed in `package.json` but not yet installed in this workspace. Run `npm install` (or `bun install`) before building, linting, or testing.

## Features

- 🚦 Dual-tab sidebar for **Sort** and **Search/Pathfinding** scenarios with responsive layout.
- 📊 Array sort visualiser (Bubble, Insertion, Selection, Merge, Quick, Heap) emitting detailed frame metrics with optional value labels.
- 🔍 Array search (Linear, Binary) and 🧭 grid BFS pathfinding with live FPS-aware playback controls.
- ⚡ Custom `requestAnimationFrame` loop with speed control (0.25×–4×), step, pause/resume, and keyboard shortcuts (`Space`, `[`, `]`, `0`).
- 🎨 Tailwind-powered dark theme, Framer Motion micro-interactions, accessible form controls, and metric summaries.
- 🧪 Vitest suites covering core algorithm correctness (sorting, searching, BFS pathfinding).

## Getting Started

```bash
npm install
npm run dev
```

Core scripts:

- `npm run dev` – Vite dev server
- `npm run build` – Type-check + production build
- `npm run lint` – ESLint (type-aware)
- `npm run test` – Vitest unit tests

A Husky pre-commit hook is configured to run lint + test once dependencies are installed.

## Controls & Shortcuts

- **Generate**: rebuilds the dataset for the active tab.
- **Start / Pause**: toggle playback (`Space`).
- **Step**: advance one animation frame while paused.
- **Reset / 0**: return to the first frame and halt playback.
- **Speed Slider / [` , `]`**: adjust playback tempo.
- Matrix editor: click to toggle walls, right-click or `Shift`+click to erase.

## Algorithms

### Sorting (array mode)

- Bubble, Insertion, Selection, Merge, Quick, Heap sort (Tree Sort placeholder).

### Searching & Pathfinding

- Array: Linear search, Binary search (auto-sorts dataset for visual clarity).
- Matrix: Breadth-first search pathfinding with visited/frontier/path overlays.
- Tree searches are scaffolded in the UI for future expansion.

## Project Structure Highlights

```
src/
  algorithms/        # Sorting, searching, pathfinding generators
  components/        # Sidebar UI, stage renderers, controls
  hooks/             # RAF playback, keyboard shortcuts, canvas helpers
  lib/               # Data generation, util helpers, frame builders
  stores/            # Zustand slices (UI, sort, search)
  tests/             # Vitest suites for algorithms
```

## Testing

Run `npm run test` to execute Vitest suites. Snapshot-style frame checks can be extended for regression protection; see `src/tests/sortAlgorithms.test.ts` and friends for examples.

## Roadmap

- Implement tree visualisation frames (Tree Sort + tree search traversals).
- Additional pathfinding algorithms (DFS, Dijkstra, A* with heuristics).
- Canvas interaction polish (drag walls, start/end hotkeys) and deltas for large grids.
- Bundle optimisation + Lighthouse profiling before deployment.

Drop screenshots/GIFs into `public/` and reference them here once the visual polish pass is complete.
# dsa
