#  Task Manager

> A fully-typed Task Manager application built with React 18, TypeScript, and Vite — backed by a live REST API powered by json-server.

---

##  Features

- **Add tasks** — create tasks with a title, description, and status via a controlled form
- **Edit tasks** — click Edit to pre-fill the form; submit to update in place (no duplicates)
- **Delete tasks** — remove any task instantly
- **Filter tasks** — filter by All / Todo / In Progress / Done with live counts per tab
- **Active filter highlight** — the selected filter is visually highlighted
- **Metrics bar** — live summary of Total, Todo, In Progress, and Completed counts
- **Form validation** — empty title is blocked with an inline error message
- **Loading & error states** — spinner while fetching, error banner if the server is unreachable
- **JSON backend** — all CRUD operations persist to `server/db.json` via json-server REST API
- **Fully typed** — no `any` anywhere; all state, props, and events carry proper TypeScript types

---

##  Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [React](https://react.dev) | 18 | UI library |
| [TypeScript](https://www.typescriptlang.org) | 5 | Static type safety |
| [Vite](https://vitejs.dev) | 5 | Dev server & production bundler |
| [json-server](https://github.com/typicode/json-server) | 0.17 | Zero-config mock REST API |
| [concurrently](https://github.com/open-cli-tools/concurrently) | 8 | Run frontend + backend together |
| CSS Modules | — | Scoped, collision-free component styles |

---

##  Folder Structure

```
task-manager/
├── index.html
├── package.json
├── vite.config.ts           ← Vite config + proxy /api → :3001
├── tsconfig.json
├── tsconfig.node.json
├── .eslintrc.cjs
├── .gitignore
│
├── server/
│   └── db.json              ← JSON "database" — tasks array lives here
│
└── src/
    ├── vite-env.d.ts        ← CSS module type declaration
    ├── main.tsx             ← React DOM entry point
    ├── App.tsx              ← Root component
    ├── App.css              ← Global reset & base styles
    │
    ├── types/
    │   └── task.ts          ← Task, TaskStatus, FilterOption, TaskFormData, TaskFormErrors
    │
    ├── services/
    │   └── taskApi.ts       ← Typed fetch wrappers: getAll / create / update / remove
    │
    ├── hooks/
    │   └── useTasks.ts      ← Async CRUD, loading/error state, derived counts
    │
    ├── components/
    │   ├── TaskCard.tsx          ← Reusable task card (title, description, badge, actions)
    │   ├── TaskCard.module.css
    │   ├── TaskForm.tsx          ← Controlled add/edit form with validation
    │   ├── TaskForm.module.css
    │   ├── FilterBar.tsx         ← Filter button group with active highlight
    │   ├── FilterBar.module.css
    │   ├── StatusBadge.tsx       ← Colour-coded status pill (todo / in-progress / done)
    │   ├── StatusBadge.module.css
    │   ├── MetricCard.tsx        ← Single summary stat card
    │   └── MetricCard.module.css
    │
    └── pages/
        ├── TaskManager.tsx       ← Page-level orchestrator, wires all components
        └── TaskManager.module.css
```

---

##  Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start both servers

```bash
npm run start
```

This launches two processes simultaneously:

| Process | URL | Description |
|---------|-----|-------------|
| json-server (backend) | `http://localhost:3001` | REST API served from `server/db.json` |
| Vite dev server (frontend) | `http://localhost:3000` | React application |

> **Tip:** Verify the backend is up by opening `http://localhost:3001/tasks` in your browser — you should see the raw JSON array.

### Run separately (optional)

```bash
npm run server   # backend only  → http://localhost:3001
npm run dev      # frontend only → http://localhost:3000
```

---

##  API Reference

The backend is a standard json-server REST API. All data is persisted to `server/db.json`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/tasks` | Fetch all tasks |
| `POST` | `/tasks` | Create a new task |
| `PUT` | `/tasks/:id` | Replace an existing task |
| `DELETE` | `/tasks/:id` | Delete a task |

### Example — create a task

```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New task","description":"Details here","status":"todo"}'
```

---

##  Component Overview

| Component | Props | Responsibility |
|-----------|-------|----------------|
| `TaskManager` | — | Page orchestrator; owns `editingTask` state |
| `TaskForm` | `editingTask`, `onSubmit`, `onCancel` | Controlled add/edit form with validation |
| `TaskCard` | `task`, `onEdit`, `onDelete` | Displays a single task with actions |
| `FilterBar` | `activeFilter`, `counts`, `onFilterChange` | Filter button group |
| `StatusBadge` | `status` | Colour-coded status pill |
| `MetricCard` | `label`, `value`, `variant?` | Single summary stat |

---

##  Custom Hook — `useTasks`

All task state, async operations, and derived counts live in one hook:

```ts
const {
  filteredTasks,    // Task[] matching the active filter
  filter,           // active FilterOption
  setFilter,
  loading,          // true while fetching
  error,            // string | null — set on any API failure
  totalCount,
  doneCount,
  inProgressCount,
  todoCount,
  fetchTasks,       // manually re-fetch all tasks
  addTask,          // (data: TaskFormData) => Promise<void>
  updateTask,       // (id: number, data: TaskFormData) => Promise<void>
  deleteTask,       // (id: number) => Promise<void>
} = useTasks();
```

---

##  Available Scripts

```bash
npm run start        # run frontend + backend together (recommended)
npm run dev          # Vite dev server only
npm run server       # json-server only
npm run build        # type-check + production build → dist/
npm run preview      # serve the production build locally
npm run lint         # ESLint across all .ts / .tsx files
npm run type-check   # tsc without emitting files
```

---

##  Type Definitions

```ts
// src/types/task.ts

export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}

export type FilterOption = "all" | TaskStatus;

export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
}

export interface TaskFormErrors {
  title?: string;
}
```

---
