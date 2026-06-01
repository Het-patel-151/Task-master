import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { FullPageSpinner } from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { useDebounce } from '../hooks/useDebounce'

function UserCard({ user }) {
  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  const colors   = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-pink-500', 'bg-orange-500', 'bg-teal-500']
  const color    = colors[user.id % colors.length]

  return (
    <div className="card p-5 hover:shadow-md transition-shadow duration-150 group">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm truncate group-hover:text-brand-500 transition-colors">
            {user.name}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">@{user.username}</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <span>🌐</span>
          <a href={`http://${user.website}`} target="_blank" rel="noreferrer"
            className="hover:text-brand-500 transition truncate" onClick={e => e.stopPropagation()}>
            {user.website}
          </a>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <span>🏢</span>
          <span className="truncate">{user.company?.name}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <span>📍</span>
          <span className="truncate">{user.address?.city}</span>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-2/3" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-4/5" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2" />
        </div>
      </div>
      <div className="border-t border-gray-100 dark:border-gray-800 pt-4 space-y-2">
        {[1,2,3].map(i => (
          <div key={i} className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" style={{width: `${60 + i * 10}%`}} />
        ))}
      </div>
    </div>
  )
}

export default function Users() {
  const { data: users, loading, error, refetch } = useFetch('https://jsonplaceholder.typicode.com/users')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const filtered = users
    ? users.filter(u =>
        u.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        u.email.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        u.company?.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
    : []

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Team Members</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Fetched live from JSONPlaceholder API
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={refetch}>↻ Refresh</Button>
      </div>

      {/* Search */}
      {!loading && !error && (
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            className="input pl-9"
            placeholder="Search by name, email, or company..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      )}

      {/* States */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {error && (
        <div className="card p-8 text-center">
          <p className="text-4xl mb-3">⚠️</p>
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-1">Failed to fetch users</h3>
          <p className="text-sm text-gray-500 mb-4">{error}</p>
          <Button onClick={refetch}>Try Again</Button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState icon="👥" title="No users found" message="Try a different search term." />
      )}

      {!loading && !error && filtered.length > 0 && (
        <>
          <p className="text-xs text-gray-400">{filtered.length} user{filtered.length !== 1 ? 's' : ''} shown</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(user => <UserCard key={user.id} user={user} />)}
          </div>
        </>
      )}
    </div>
  )
}
