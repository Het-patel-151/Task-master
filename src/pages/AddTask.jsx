import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import { CATEGORIES, STATUS_CONFIG, PRIORITY_CONFIG } from '../utils/helpers'

export default function AddTask() {
  const { dispatch } = useApp()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { status: 'todo', priority: 'medium', category: 'Development' },
  })

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 500))
    dispatch({ type: 'ADD', task: data })
    navigate('/tasks')
  }

  return (
    <div className="max-w-xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Link to="/" className="hover:text-brand-500">Dashboard</Link>
        <span>/</span>
        <Link to="/tasks" className="hover:text-brand-500">Tasks</Link>
        <span>/</span>
        <span className="text-gray-700 dark:text-gray-300 font-medium">New Task</span>
      </nav>

      <div className="card p-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-6">Create New Task</h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {/* Title */}
          <Input
            label="Title *"
            placeholder="What needs to be done?"
            error={errors.title?.message}
            {...register('title', {
              required: 'Title is required',
              minLength: { value: 3, message: 'Title must be at least 3 characters' },
              maxLength: { value: 100, message: 'Title must be under 100 characters' },
            })}
          />

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
            <textarea
              rows={4}
              className="input resize-none"
              placeholder="Add more details about this task..."
              {...register('description', {
                maxLength: { value: 500, message: 'Description must be under 500 characters' },
              })}
            />
            {errors.description && (
              <p className="text-xs text-red-500">{errors.description.message}</p>
            )}
          </div>

          {/* Status, Priority, Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select
              label="Status *"
              error={errors.status?.message}
              options={Object.entries(STATUS_CONFIG).map(([v, c]) => ({ value: v, label: c.label }))}
              {...register('status', { required: true })}
            />
            <Select
              label="Priority *"
              error={errors.priority?.message}
              options={Object.entries(PRIORITY_CONFIG).map(([v, c]) => ({ value: v, label: c.label }))}
              {...register('priority', { required: true })}
            />
            <Select
              label="Category"
              options={CATEGORIES.filter(c => c !== 'All').map(c => ({ value: c, label: c }))}
              {...register('category')}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Button type="submit" isLoading={isSubmitting}>
              Create Task
            </Button>
            <Button type="button" variant="secondary" onClick={() => reset()}>
              Reset
            </Button>
            <Link to="/tasks" className="btn btn-ghost ml-auto">
              Cancel
            </Link>
          </div>
        </form>
      </div>

      {/* Tips */}
      <div className="card p-4">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Tips</h4>
        <ul className="space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
          <li>✓ Use clear, actionable titles (e.g. "Fix login bug" not "Fix stuff")</li>
          <li>✓ Set priority carefully — keep High priority for truly urgent tasks</li>
          <li>✓ Add a description to give context to your teammates</li>
          <li>✓ Assign the right category so it's easy to filter later</li>
        </ul>
      </div>
    </div>
  )
}
