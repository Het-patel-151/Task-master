import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useDebounce } from '../hooks/useDebounce'
import TaskCard from '../components/ui/TaskCard'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { CATEGORIES, STATUS_CONFIG, PRIORITY_CONFIG } from '../utils/helpers'

const STATUSES  = ['All', 'todo', 'in-progress', 'done']
const PRIORITIES = ['All', 'high', 'medium', 'low']
const SORTS      = [
  { value: 'newest',   label: 'Newest First' },
  { value: 'oldest',   label: 'Oldest First' },
  { value: 'priority', label: 'Priority'     },
  { value: 'title',    label: 'Title A-Z'    },
]
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export default function Tasks() {
  const { tasks, dispatch } = useApp()
  const [search,   setSearch]   = useState('')
  const [status,   setStatus]   = useState('All')
  const [priority, setPriority] = useState('All')
  const [category, setCategory] = useState('All')
  const [sort,     setSort]     = useState('newest')
  const [view,     setView]     = useState('grid') // grid | list

  const debouncedSearch = useDebounce(search, 300)

  const filtered = useMemo(() => {
    let result = [...tasks]

    // Search
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q) ||
        t.category?.toLowerCase().includes(q)
      )
    }

    // Filters
    if (status   !== 'All') result = result.filter(t => t.status   === status)
    if (priority !== 'All') result = result.filter(t => t.priority === priority)
    if (category !== 'All') result = result.filter(t => t.category === category)

    // Sort
    result.sort((a, b) => {
      if (sort === 'newest')   return new Date(b.createdAt) - new Date(a.createdAt)
      if (sort === 'oldest')   return new Date(a.createdAt) - new Date(b.createdAt)
      if (sort === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      if (sort === 'title')    return a.title.localeCompare(b.title)
      return 0
    })

    return result
  }, [tasks, debouncedSearch, status, priority, category, sort])

  const clearFilters = () => {
    setSearch(''); setStatus('All'); setPriority('All'); setCategory('All'); setSort('newest')
  }
  const hasFilters = search || status !== 'All' || priority !== 'All' || category !== 'All'

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">All Tasks</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filtered.length} of {tasks.length} tasks
          </p>
        </div>
        <Link to="/tasks/new" className="btn btn-primary">+ New Task</Link>
      </div>

      {/* Search + Filters */}
      <div className="card p-4 space-y-3">
        {/* Search bar */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            className="input pl-9"
            placeholder="Search tasks by title, description, category..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm"
            >✕</button>
          )}
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap gap-2 items-center">
          {/* Status filter */}
          <div className="flex gap-1 flex-wrap">
            {STATUSES.map(s => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  status === s
                    ? 'bg-brand-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
                }`}
              >
                {s === 'All' ? 'All Status' : STATUS_CONFIG[s]?.label}
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-gray-200 dark:bg-gray-700 hidden sm:block" />

          {/* Priority */}
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className="input py-1.5 text-xs w-auto min-w-[110px]"
          >
            {PRIORITIES.map(p => (
              <option key={p} value={p}>{p === 'All' ? 'All Priority' : PRIORITY_CONFIG[p]?.label}</option>
            ))}
          </select>

          {/* Category */}
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="input py-1.5 text-xs w-auto min-w-[110px]"
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="input py-1.5 text-xs w-auto min-w-[120px]"
          >
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>

          {/* View toggle */}
          <div className="ml-auto flex gap-1">
            <button
              onClick={() => setView('grid')}
              className={`p-2 rounded-lg text-sm transition ${view === 'grid' ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/20' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >▦</button>
            <button
              onClick={() => setView('list')}
              className={`p-2 rounded-lg text-sm transition ${view === 'list' ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/20' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >≡</button>
          </div>

          {hasFilters && (
            <button onClick={clearFilters} className="text-xs text-red-500 hover:text-red-600 font-medium px-2">
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Task Grid / List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No tasks found"
          message="Try adjusting your search or filters."
          action={hasFilters && <Button variant="secondary" onClick={clearFilters}>Clear filters</Button>}
        />
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(task => <TaskCard key={task.id} task={task} />)}
        </div>
      ) : (
        <div className="card overflow-hidden">
          {/* Table header */}
          <div className="hidden sm:grid grid-cols-[1fr_120px_100px_100px_80px] gap-4 px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            {['Title', 'Category', 'Status', 'Priority', 'Actions'].map(h => (
              <span key={h} className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{h}</span>
            ))}
          </div>
          {filtered.map((task, i) => (
            <div
              key={task.id}
              className={`grid grid-cols-1 sm:grid-cols-[1fr_120px_100px_100px_80px] gap-2 sm:gap-4 px-4 py-3 items-center border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition ${i === filtered.length - 1 ? 'border-b-0' : ''}`}
            >
              <Link to={`/tasks/${task.id}`} className="font-medium text-sm text-gray-800 dark:text-gray-200 hover:text-brand-500 line-clamp-1">
                {task.title}
              </Link>
              <span className="text-xs text-gray-500">{task.category}</span>
              <span className={`badge ${STATUS_CONFIG[task.status].badge} w-fit`}>{STATUS_CONFIG[task.status].label}</span>
              <span className={`badge ${PRIORITY_CONFIG[task.priority].badge} w-fit`}>{PRIORITY_CONFIG[task.priority].label}</span>
              <div className="flex gap-1">
                <button
                  onClick={() => dispatch({ type: 'TOGGLE_STATUS', id: task.id })}
                  className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-brand-500 transition text-sm"
                  title="Toggle status"
                >↻</button>
                <button
                  onClick={() => { if (window.confirm('Delete?')) dispatch({ type: 'DELETE', id: task.id }) }}
                  className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition text-sm"
                  title="Delete"
                >✕</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
