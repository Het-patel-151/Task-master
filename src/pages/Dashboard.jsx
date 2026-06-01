import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import StatCard from '../components/ui/StatCard'
import TaskCard from '../components/ui/TaskCard'
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../utils/helpers'

export default function Dashboard() {
  const { tasks, stats, user } = useApp()

  const recentTasks = tasks.slice(0, 4)
  const highPriority = tasks.filter(t => t.priority === 'high' && t.status !== 'done')

  const completionRate = stats.total > 0
    ? Math.round((stats.done / stats.total) * 100)
    : 0

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Good morning, {user?.name?.split(' ')[0]} 👋
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            You have <span className="font-semibold text-brand-500">{stats.inProgress}</span> tasks in progress
          </p>
        </div>
        <Link to="/tasks/new" className="btn btn-primary hidden sm:inline-flex">
          + New Task
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks"   value={stats.total}      icon="📋" color="purple" delta="All tasks" />
        <StatCard label="To Do"         value={stats.todo}       icon="○"  color="yellow" delta="Not started" />
        <StatCard label="In Progress"   value={stats.inProgress} icon="◑"  color="blue"   delta="Active now" />
        <StatCard label="Completed"     value={stats.done}       icon="●"  color="green"  delta={`${completionRate}% done`} />
      </div>

      {/* Progress Bar */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Overall Progress</h3>
          <span className="text-sm font-bold text-brand-500">{completionRate}%</span>
        </div>
        <div className="w-full h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>{stats.done} completed</span>
          <span>{stats.total - stats.done} remaining</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Recent Tasks</h3>
            <Link to="/tasks" className="text-xs text-brand-500 hover:text-brand-600 font-medium">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {recentTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>

        {/* High Priority */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">🔥 High Priority</h3>
          <div className="space-y-2">
            {highPriority.length === 0 ? (
              <div className="card p-4 text-center">
                <p className="text-2xl mb-1">🎉</p>
                <p className="text-xs text-gray-500">All high priority tasks done!</p>
              </div>
            ) : (
              highPriority.map(task => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.id}`}
                  className="card p-3 block hover:border-red-300 transition group"
                >
                  <p className="text-xs font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand-500 line-clamp-1">
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`badge ${STATUS_CONFIG[task.status].badge}`}>
                      {STATUS_CONFIG[task.status].label}
                    </span>
                    <span className="text-[10px] text-gray-400">{task.category}</span>
                  </div>
                </Link>
              ))
            )}
          </div>

          {/* Category breakdown */}
          <div className="card p-4 mt-4">
            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">By Status</h4>
            {Object.entries(STATUS_CONFIG).map(([key, val]) => {
              const count = tasks.filter(t => t.status === key).length
              const pct   = stats.total > 0 ? (count / stats.total) * 100 : 0
              return (
                <div key={key} className="mb-2.5">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600 dark:text-gray-400">{val.label}</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">{count}</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full">
                    <div
                      className={`h-full rounded-full ${key === 'done' ? 'bg-green-500' : key === 'in-progress' ? 'bg-blue-500' : 'bg-gray-400'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
