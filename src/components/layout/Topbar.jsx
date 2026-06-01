import { useLocation, Link } from 'react-router-dom'

const titles = {
  '/':          { label: 'Dashboard',  desc: 'Overview of your tasks' },
  '/tasks':     { label: 'Tasks',      desc: 'Manage all your tasks' },
  '/tasks/new': { label: 'New Task',   desc: 'Create a new task' },
  '/users':     { label: 'Team',       desc: 'Your teammates' },
}

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const isDetail = pathname.startsWith('/tasks/') && pathname !== '/tasks/new'
  const meta = titles[pathname] || (isDetail ? { label: 'Task Detail', desc: 'Task information' } : { label: 'Page', desc: '' })

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          ☰
        </button>
        <div>
          <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100">{meta.label}</h1>
          <p className="text-xs text-gray-400 hidden sm:block">{meta.desc}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link
          to="/tasks/new"
          className="btn btn-primary text-xs px-3 py-1.5"
        >
          + Add Task
        </Link>
      </div>
    </header>
  )
}
