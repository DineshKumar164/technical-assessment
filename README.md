# VectorShift Pipeline Builder — Technical Assessment

A drag-and-drop AI pipeline editor built with React + ReactFlow on the frontend and Python/FastAPI on the backend.

## Running locally

**Frontend**
```bash
cd frontend
npm install
npm start
```

**Backend**
```bash
cd backend
uvicorn main:app --reload
```

## What was built

### Part 1 — Node Abstraction (`BaseNode.js`)
All node types share a single `BaseNode` component that handles the visual chrome: header, accent colors, and handle rendering. Each node only defines what's unique to it — its fields and handle config. Body content is passed as `children` rather than a config array, which keeps things flexible (the TextNode's dynamic handles would collapse a config-driven approach).

Nine total node types: Input, Output, LLM, Text, Filter, Merge, Transform, API Call, Note.

### Part 2 — Styling
Dark glassmorphism theme with per-node accent colors, consistent spacing/radius scale, and CSS custom properties (`--node-accent`, `--node-accent-rgb`) that flow from BaseNode down to handles and hover glows.

### Part 3 — Text Node Logic
- Textarea auto-grows in **both height** (via `scrollHeight`) and **width** (via a hidden mirror element measuring the longest line, capped at 480px)
- Variables in `{{ varName }}` syntax are parsed with a regex that validates JS identifier rules
- Each unique variable gets a left-side Handle, evenly distributed vertically
- When a variable is removed from the text, any edges connected to that handle are cleaned up immediately via the store's `onEdgesChange`

### Part 4 — Backend Integration
- Backend uses **Kahn's algorithm** (topological sort via in-degree) for DAG detection — easier to reason about than DFS because the termination condition is a single integer comparison
- Frontend POSTs `{ nodes, edges }` to `/pipelines/parse` and displays results in a modal showing node count, edge count, and DAG status with a cycle warning if applicable
