import { Link, useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
      <div className="text-center">
        <h1 className="text-8xl font-black text-gray-200 dark:text-gray-800 select-none">404</h1>
        <p className="text-2xl font-bold text-gray-700 dark:text-gray-300 mt-4 mb-2">Page not found</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">The page you're looking for doesn't exist.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate(-1)} className="btn btn-secondary">← Go back</button>
          <Link to="/" className="btn btn-primary">Go home</Link>
        </div>
      </div>
    </div>
  )
}
