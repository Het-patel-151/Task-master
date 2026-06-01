import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Badge from '../components/ui/Badge'
import { STATUS_CONFIG, PRIORITY_CONFIG, CATEGORIES, formatDate } from '../utils/helpers'

export default function TaskDetail() {
  const { id }     = useParams()
  const { tasks, dispatch } = useApp()
  const navigate   = useNavigate()
  const [editing, setEditing] = useState(false)

  const task = tasks.find(t => t.id === Number(id))

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: task || {},
  })

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">Task not found</h2>
        <Link to="/tasks" className="btn btn-primary mt-4">← Back to Tasks</Link>
      </div>
    )
  }

  const onSave = async (data) => {
    await new Promise(r => setTimeout(r, 400))
    dispatch({ type: 'UPDATE', task: { ...task, ...data } })
    setEditing(false)
  }

  const onDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch({ type: 'DELETE', id: task.id })
      navigate('/tasks')
    }
  }

  const status   = STATUS_CONFIG[task.status]
  const priority = PRIORITY_CONFIG[task.priority]

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Link to="/" className="hover:text-brand-500 transition">Dashboard</Link>
        <span>/</span>
        <Link to="/tasks" className="hover:text-brand-500 transition">Tasks</Link>
        <span>/</span>
        <span className="text-gray-700 dark:text-gray-300 font-medium truncate max-w-[200px]">{task.title}</span>
      </nav>

      {/* Card */}
      <div className="card p-6 space-y-5">
        {!editing ? (
          <>
            {/* View mode */}
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 leading-snug">
                {task.title}
              </h1>
              <div className="flex gap-2 flex-shrink-0">
                <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>✏ Edit</Button>
                <Button variant="danger"    size="sm" onClick={onDelete}>Delete</Button>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <span className={`badge ${status.badge}`}>{status.icon} {status.label}</span>
              <span className={`badge ${priority.badge}`}>{priority.label} Priority</span>
              {task.category && <span className="badge badge-purple">{task.category}</span>}
            </div>

            {/* Description */}
            {task.description && (
              <div className="prose prose-sm max-w-none">
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {task.description}
                </p>
              </div>
            )}

            {/* Meta */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Created</p>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{formatDate(task.createdAt)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Status</p>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{status.label}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">ID</p>
                <p className="text-sm font-mono text-gray-500">#{task.id}</p>
              </div>
            </div>

            {/* Quick status cycle */}
            <div className="flex gap-2 pt-2">
              {Object.entries(STATUS_CONFIG).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => dispatch({ type: 'UPDATE', task: { ...task, status: key } })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    task.status === key
                      ? 'bg-brand-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
                  }`}
                >
                  {val.icon} {val.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Edit mode */}
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Edit Task</h2>
            <form onSubmit={handleSubmit(onSave)} className="space-y-4">
              <Input
                label="Title *"
                error={errors.title?.message}
                {...register('title', { required: 'Title is required', minLength: { value: 3, message: 'Min 3 characters' } })}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                <textarea
                  rows={4}
                  className="input resize-none"
                  placeholder="Task description..."
                  {...register('description')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select
                  label="Status"
                  options={Object.entries(STATUS_CONFIG).map(([v, c]) => ({ value: v, label: c.label }))}
                  {...register('status')}
                />
                <Select
                  label="Priority"
                  options={Object.entries(PRIORITY_CONFIG).map(([v, c]) => ({ value: v, label: c.label }))}
                  {...register('priority')}
                />
                <Select
                  label="Category"
                  options={CATEGORIES.filter(c => c !== 'All').map(c => ({ value: c, label: c }))}
                  {...register('category')}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" isLoading={isSubmitting}>Save Changes</Button>
                <Button type="button" variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
