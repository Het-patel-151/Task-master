import { createContext, useContext, useReducer, useState, useEffect } from 'react'

// ─── Initial Data ───────────────────────────────────────────────────────────
const initialTasks = [
  { id: 1, title: 'Design system architecture', description: 'Plan the overall folder structure and component hierarchy.', status: 'done',        priority: 'high',   category: 'Planning',     createdAt: '2025-05-01' },
  { id: 2, title: 'Set up React + Vite project', description: 'Initialize project with Vite, Tailwind CSS, and ESLint.', status: 'done',        priority: 'high',   category: 'Setup',        createdAt: '2025-05-02' },
  { id: 3, title: 'Build reusable UI components', description: 'Create Button, Input, Modal, Badge, and Card components.', status: 'in-progress', priority: 'high',   category: 'Development',  createdAt: '2025-05-05' },
  { id: 4, title: 'Implement React Router',       description: 'Set up multi-page routing with protected routes.',       status: 'in-progress', priority: 'medium', category: 'Development',  createdAt: '2025-05-06' },
  { id: 5, title: 'API integration with Axios',   description: 'Connect to JSONPlaceholder for users and posts.',        status: 'todo',        priority: 'medium', category: 'Backend',      createdAt: '2025-05-07' },
  { id: 6, title: 'Forms with React Hook Form',   description: 'Add form validation using react-hook-form.',             status: 'todo',        priority: 'medium', category: 'Development',  createdAt: '2025-05-08' },
  { id: 7, title: 'Context API + useReducer',     description: 'Global state management for tasks, theme, and user.',    status: 'in-progress', priority: 'high',   category: 'State',        createdAt: '2025-05-09' },
  { id: 8, title: 'Deploy to Vercel',             description: 'Configure production build and deploy.',                 status: 'todo',        priority: 'low',    category: 'DevOps',       createdAt: '2025-05-10' },
]

// ─── Reducer ────────────────────────────────────────────────────────────────
function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [{ ...action.task, id: Date.now(), createdAt: new Date().toISOString().slice(0, 10) }, ...state]
    case 'UPDATE':
      return state.map(t => t.id === action.task.id ? { ...t, ...action.task } : t)
    case 'DELETE':
      return state.filter(t => t.id !== action.id)
    case 'TOGGLE_STATUS': {
      const cycle = { todo: 'in-progress', 'in-progress': 'done', done: 'todo' }
      return state.map(t => t.id === action.id ? { ...t, status: cycle[t.status] } : t)
    }
    default:
      return state
  }
}

// ─── Context ────────────────────────────────────────────────────────────────
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const stats = {
    total:      tasks.length,
    todo:       tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    done:       tasks.filter(t => t.status === 'done').length,
  }

  return (
    <AppContext.Provider value={{ tasks, dispatch, theme, toggleTheme, user, login, logout, stats }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
