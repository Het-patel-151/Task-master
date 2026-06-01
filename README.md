# React Task Master 🚀

A complete, production-ready React project demonstrating:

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

## 🚀 Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
npx netlify-cli deploy --dir=dist --prod
```

### GitHub Pages
1. In `vite.config.js`, set `base: '/your-repo-name/'`
2. `npm install --save-dev gh-pages`
3. Add to `package.json`: `"deploy": "gh-pages -d dist"`
4. `npm run build && npm run deploy`

---

## 🌐 Environment Variables

Create `.env.local` in the root:
```
VITE_API_URL=https://jsonplaceholder.typicode.com
VITE_APP_NAME=TaskMaster
```

Access in code: `import.meta.env.VITE_API_URL`

---

## 📦 Tech Stack

| Tool               | Purpose                      |
|--------------------|------------------------------|
| React 18           | UI library                   |
| Vite               | Build tool & dev server      |
| Tailwind CSS v3    | Utility-first styling        |
| React Router v6    | Client-side routing          |
| React Hook Form    | Form state & validation      |
| Axios              | HTTP client with interceptors|

---

## 💡 Key Concepts Covered

### Context API + useReducer
See `src/context/AppContext.jsx` — global tasks, theme, user state.

### Custom Hooks
- `useFetch(url)` — generic fetch with loading/error/refetch
- `useDebounce(value, delay)` — debounce search inputs

### Protected Routes
See `src/App.jsx` — `<ProtectedRoute>` component wrapping authenticated pages.

### CRUD Operations
See `src/pages/Tasks.jsx` and `src/context/AppContext.jsx` — ADD, UPDATE, DELETE, TOGGLE_STATUS via dispatch.

### Responsive Design
Sidebar collapses to hamburger on mobile. Grid switches from 3-col to 1-col. Uses Tailwind `sm:`, `md:`, `lg:` breakpoints throughout.
