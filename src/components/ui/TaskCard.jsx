import { Link } from 'react-router-dom'
import Badge from './Badge'
import Button from './Button'
import { STATUS_CONFIG, PRIORITY_CONFIG, formatDate } from '../../utils/helpers'
import { useApp } from '../../context/AppContext'

export default function TaskCard({ task }) {
  const { dispatch } = useApp()
  const status   = STATUS_CONFIG[task.status]
  const priority = PRIORITY_CONFIG[task.priority]

  const handleDelete = (e) => {
    e.preventDefault()
    if (window.confirm('Delete this task?')) {
      dispatch({ type: 'DELETE', id: task.id })
    }
  }

  const handleToggle = (e) => {
    e.preventDefault()
    dispatch({ type: 'TOGGLE_STATUS', id: task.id })
  }

  return (
    <Link
      to={`/tasks/${task.id}`}
      className="card p-4 block hover:shadow-md hover:border-brand-500/30 transition-all duration-150 group"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-medium text-gray-900 dark:text-gray-100 text-sm leading-snug group-hover:text-brand-500 transition-colors line-clamp-2">
          {task.title}
        </h3>
        <div className="flex gap-1.5 flex-shrink-0">
          <Badge variant={priority.badge.replace('badge-', '')}>{priority.label}</Badge>
        </div>
      </div>

      {task.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Badge variant={status.badge.replace('badge-', '')}>
            {status.icon} {status.label}
          </Badge>
          {task.category && (
            <span className="text-xs text-gray-400 dark:text-gray-500">{task.category}</span>
          )}
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleToggle}
            title="Cycle status"
            className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-brand-500 transition text-xs"
          >
            ↻
          </button>
          <button
            onClick={handleDelete}
            title="Delete"
            className="p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition text-xs"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="text-[10px] text-gray-300 dark:text-gray-700 mt-2">
        {formatDate(task.createdAt)}
      </div>
    </Link>
  )
}
