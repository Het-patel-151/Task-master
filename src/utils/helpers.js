export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}

export const PRIORITY_CONFIG = {
  high:   { label: 'High',   badge: 'badge-red',    dot: 'bg-red-500'    },
  medium: { label: 'Medium', badge: 'badge-yellow',  dot: 'bg-yellow-500' },
  low:    { label: 'Low',    badge: 'badge-green',   dot: 'bg-green-500'  },
}

export const STATUS_CONFIG = {
  'todo':        { label: 'To Do',       badge: 'badge-gray',   icon: '○' },
  'in-progress': { label: 'In Progress', badge: 'badge-blue',   icon: '◑' },
  'done':        { label: 'Done',        badge: 'badge-green',  icon: '●' },
}

export const CATEGORIES = ['All', 'Planning', 'Setup', 'Development', 'Backend', 'State', 'DevOps']
