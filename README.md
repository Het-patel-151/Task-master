# React Task Master 🚀

project consist of

- ✅ JSX, Components, Props
- ✅ useState, useEffect, useReducer, useContext, useRef, custom hooks
- ✅ Conditional Rendering, Lists & Keys
- ✅ Tailwind CSS, Responsive Design, Reusable Components
- ✅ API Integration (JSONPlaceholder), Loading & Error States, Skeleton UI
- ✅ React Router v6, Multi-page SPA, Protected Routes
- ✅ Context API + useReducer for Global State Management
- ✅ Forms with React Hook Form + Validation
- ✅ Dashboard Layout, Responsive Sidebar
- ✅ Full CRUD Operations, Search & Filter (debounced)
- ✅ Clean Folder Structure, Deployment Ready

---

## 🏗 Project Structure

```
src/
├── components/
│   ├── layout/        # Layout, Sidebar, Topbar
│   └── ui/            # Button, Input, Select, Badge, Modal, TaskCard, StatCard …
├── context/
│   └── AppContext.jsx  # Global state (theme, user, tasks via useReducer)
├── hooks/
│   ├── useFetch.js    # Generic data fetching hook
│   └── useDebounce.js # Debounce input hook
├── pages/
│   ├── Dashboard.jsx  # Stats, progress bar, recent tasks
│   ├── Tasks.jsx      # CRUD + search + filter + sort + grid/list view
│   ├── TaskDetail.jsx # View + inline edit + status cycle
│   ├── AddTask.jsx    # Form with validation
│   ├── Users.jsx      # Live API fetch with skeleton loading
│   ├── Login.jsx      # Auth form, protected routes
│   └── NotFound.jsx   # 404 page
├── services/
│   └── api.js         # Axios instance with interceptors
└── utils/
    └── helpers.js     # cn(), formatDate(), config maps
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
# → http://localhost:5173
```

### 3. Login credentials
```
Email:    admin@taskmaster.dev
Password: password123
```

---

## 🔧 Available Scripts

| Command           | Description                    |
|-------------------|--------------------------------|
| `npm run dev`     | Start dev server on port 5173  |
| `npm run build`   | Production build → `dist/`     |
| `npm run preview` | Preview production build       |

---


### Responsive Design
Sidebar collapses to hamburger on mobile. Grid switches from 3-col to 1-col. Uses Tailwind `sm:`, `md:`, `lg:` breakpoints throughout.
