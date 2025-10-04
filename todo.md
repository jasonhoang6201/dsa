You are a senior frontend engineer. Build a production-ready React web app that visualizes sorting and searching/pathfinding algorithms with a left sidebar containing two tabs: “Sort” and “Search”. Prioritize UX polish, dark theme, animation quality, and render performance.

## Tech stack & quality bar

- React + Vite + TypeScript
- Tailwind CSS (dark theme by default)
- Framer Motion for UI animations and micro-interactions
- Zustand for lightweight state management (avoid unnecessary global re-renders)
- ESLint + Prettier + TypeScript strict mode
- Vitest + React Testing Library for core logic and components
- Vercel-friendly output

## App summary

A responsive layout with a **left sidebar** (tabs: Sort, Search) and a **main canvas** pane showing interactive visualizations. All controls are in the sidebar; the main area is an animation stage.

### Global design

- Color theme: dark, accessible contrast.
  - Background `#0b0f14`, Surface `#10151c`, Card `#121924`, Border `#1e293b`
  - Primary `#60a5fa`, Accent `#22d3ee`, Success `#34d399`, Warn `#f59e0b`, Danger `#ef4444`
- Use Tailwind class tokens; keep CSS minimal. Prefer transform/opacity for animation (GPU-friendly).
- Micro-interactions: subtle hover/press states, spring transitions, focus rings.
- Keep controls keyboard-accessible; include skip-to-stage link.

## Layout & routing

- Single page app, no router needed initially.
- Layout:
  - Left Sidebar: fixed width on desktop (e.g., w-80), collapsible on mobile.
  - Main Stage: fills remaining space; centers the visualization canvas with max width and responsive padding.

## State management

- Zustand slices:
  - `uiSlice`: activeTab ('sort' | 'search'), play/pause, speed, frame index, isAnimating, sidebar collapsed.
  - `sortSlice`: mode ('array' | 'tree'), array size, array values, tree representation (BST), selected algorithm, metrics (comparisons, swaps).
  - `searchSlice`: mode ('array1d' | 'tree' | 'matrix'), data, start/end, obstacles for matrix, selected algorithm, metrics (visited, path length).
- Keep **frame buffers** outside React state during animation (use `useRef`) and only set React state on frame boundaries when necessary.
- Use derived selectors (Zustand) to avoid re-rendering unrelated components.

## Performance & animation engine

- **Animation loop**: custom `requestAnimationFrame` loop. Algorithms produce a sequence of **immutable frames** (snapshots of “renderable” state). The loop advances indices; React renders from the current frame only.
- Avoid per-cell React state in grids. Render grid via:
  - Option A (preferred): single `<canvas>` with imperative draw functions and React refs.
  - Option B: virtualized DOM (if required), but canvas is better for 30–60 FPS and large grids (e.g., 50x30+).
- Animations use transform/opacity only. No layout thrash. Batch updates.
- Heavy algorithms can run in a Web Worker later; design the algorithm API to be easily moved off the main thread.

## Algorithms & visual behavior

### SORT TAB

Controls:

- Data Mode (radio): “Array (1D)”, “Tree”
- Inputs:
  - Array: number of elements (range 5–200), distribution (random, nearly sorted, reversed, few uniques), value range.
  - Tree: number of nodes or custom input; generate BST from sequence.
- Algorithms (select): Bubble, Insertion, Selection, Merge, Quick, Heap, (Tree Sort if mode=tree; implemented as BST insert + inorder).
- Buttons: Generate, Start, Pause/Resume, Step, Reset. Speed slider (0.25x–4x).
- Metrics panel: time elapsed, frames/sec target, comparisons, swaps, memory usage (approx), current indices/pivots.
  Visualization:
- Array: bars or dots with index markers; highlight compares/swaps/pivot with color coding.
- Tree: draw BST with layered layout; highlight insertion path and inorder traversal; edges animate on visits.

### SEARCH TAB

Controls:

- Mode (radio): “Array (1D)”, “Tree”, “Matrix”
- Inputs:
  - Array (1D): size, distribution, target value.
  - Tree: number of nodes or custom values; generate balanced BST optionally; target value.
  - Matrix: grid size (e.g., 30x20), density sliders; interactive editor to toggle obstacles; click to set Start/End cells. Support drag-to-draw walls.
- Algorithms (select):
  - Array: Linear Search, Binary Search (requires sorted).
  - Tree: DFS (pre/in/post), BFS, Binary Search in BST.
  - Matrix Pathfinding: BFS, DFS, Dijkstra, A\* (4-dir + optional 8-dir). Heuristics: Manhattan (default), Euclidean (optional).
- Buttons: Generate/Randomize, Clear Obstacles (matrix), Start, Pause/Resume, Step, Reset. Speed slider.
- Metrics: visited nodes, frontier size, path length, explored %, runtime estimate.
  Visualization:
- Array/Tree: highlight current node/index, parents/children edges.
- Matrix: canvas grid; colors for walls, visited, frontier, shortest path; animate expansions; allow placing/removing walls during pause.

## File structure

- `src/`
  - `main.tsx`, `App.tsx`
  - `stores/` (`uiStore.ts`, `sortStore.ts`, `searchStore.ts`)
  - `algorithms/`
    - `sort/` (bubble.ts, insertion.ts, selection.ts, merge.ts, quick.ts, heap.ts, treeSort.ts)
    - `search/` (linear.ts, binary.ts, treeBfs.ts, treeDfs.ts)
    - `pathfinding/` (bfs.ts, dfs.ts, dijkstra.ts, astar.ts, heuristics.ts)
    - Each algorithm exports a **generator**: `(input, options) => Frame[]` where Frame is serializable and independent of UI.
  - `components/`
    - `Sidebar/` (Tabs.tsx, SortPanel.tsx, SearchPanel.tsx, CommonControls.tsx)
    - `Stage/` (StageShell.tsx, ArrayViz.tsx, TreeViz.tsx, MatrixCanvas.tsx)
    - `ui/` (Button.tsx, Toggle.tsx, Slider.tsx, Field.tsx, Tooltip.tsx, Icon.tsx)
  - `viz/`
    - `arrayRender.ts` (React component using SVG or div bars)
    - `treeLayout.ts` (computes node x/y; tidy tree algorithm)
    - `matrixCanvas.ts` (imperative draw routines; double-buffer if needed)
  - `lib/` (random.ts, generateData.ts, clamp.ts, rafLoop.ts, frameBuilder.ts)
  - `hooks/` (`useRafPlayer.ts`, `useCanvasInteraction.ts`, `useKeyboardShortcuts.ts`)
  - `styles/` (`index.css`, Tailwind base)
  - `tests/` (algorithm tests & store tests)

## Key implementation details

### Frame model

- Define discriminated unions:
  - `SortFrame` — array of heights, highlighted indices, pivot indexes, swap markers, metrics.
  - `TreeSortFrame` — nodes with {id, value, x, y}, edges, active node id, traversal state.
  - `SearchFrame` — for array/tree; active index/node; visited set.
  - `PathFrame` — for matrix; visited cells, frontier cells, current cell, final path array.
- Frames are **immutable** snapshots (plain objects/typed arrays). Avoid storing massive arrays per frame; instead store:
  - `base` dataset once and a list of operations per frame OR
  - delta-encoding operations. Provide `applyDelta(base, op)` in the renderer.
- Start with full snapshots for simplicity; switch to deltas if memory is high.

### Animation control

- `useRafPlayer`:
  - Props: `framesRef`, `speed`, `playing`
  - Internals: `currentTime`, `frameIndex` (advance by `speed`), `onFrame(index)` callback.
  - Pauses when end reached; exposes `play`, `pause`, `step`, `reset`.
- Keep `framesRef` outside state; only update a small `frameIndex` state to trigger render of the stage (single component re-render).

### Rendering strategies

- Array/Tree: SVG preferred (crisp + transforms). Use `<g>` with `transform` for whole animation layers.
- Matrix: `<canvas>` with a single imperative draw per frame:
  - Maintain an `ImageData` buffer when necessary.
  - Only redraw cells that changed if using deltas; otherwise redraw full frame (still fast for ≤ 100k cells at 60 FPS with fills).

### Sidebar UX

- Radio groups for data mode.
- Algorithm select with helpful tooltips (O(n), stable?, etc).
- Speed slider with tick marks; display ms/frame.
- “Generate” confirms dataset size; “Reset” returns to first frame state.
- For matrix editor:
  - Click = toggle wall; drag = paint walls; shift+drag = erase.
  - Keybindings: `S` (start), `E` (end), `C` (clear walls), `Space` (play/pause), `[` `]` speed down/up.

### Accessibility

- Proper labels/aria for controls; focus rings.
- Live region for metrics updates during pause/stop (don’t spam during active play).

## Algorithms requirements (correctness + frames)

- Sorting: all six classic algorithms; produce frames for comparisons, swaps, merges/partitions. Tree Sort shows insertion path and inorder traversal.
- Searching:
  - Array: linear & binary (binary requires sorted input; auto-sort copy for demo with warning tag).
  - Tree: BFS/DFS traversals; show queue/stack sizes.
  - Matrix: BFS, DFS, Dijkstra (uniform cost), A\* (Manhattan default). Cells 4-direction by default; option for 8-direction. Diagonals blocked by corners unless both adjacent sides are open (toggleable).
- Each algorithm must export: `run(input, options): Frame[]` with `metrics`.

## Tests

- Unit tests for each algorithm (correctness on small fixtures).
- Snapshot tests for first 5 frames of each algorithm to catch regressions.
- Store tests: actions update only relevant slices (Zustand selectors memoized).

## Commands & tooling

- Scaffold Vite + TS + Tailwind; configure Tailwind dark mode 'class'.
- Set up ESLint/Prettier, Husky pre-commit for lint+test.
- Provide `npm run dev`, `build`, `preview`, `test`.

## Deliverables

1. Complete codebase with the structure above.
2. A polished UI:
   - Left sidebar with “Sort” & “Search” tabs.
   - Array/Tree/Matrix visualizations as described.
   - Dark theme, fluid animations, responsive layout.
3. README:
   - Features, controls, keyboard shortcuts, algorithms list, performance notes.
   - Screenshots/GIFs.
4. Minimal sample datasets for quick demo.

## Acceptance criteria

- Animations run at ≥ 60 FPS on a typical laptop for arrays up to 200 items and matrix up to 50x30.
- Pausing/resuming is instant; stepping advances exactly one frame.
- No noticeable re-render storms (verify via React Profiler).
- All algorithms produce correct results on tests.
- Interactive matrix editor works smoothly (click/drag walls, set start/end).
- Lighthouse perf ≥ 90 in dev build on desktop.
