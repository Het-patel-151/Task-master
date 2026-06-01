import { useForm } from 'react-hook-form'
import { useNavigate, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { useState } from 'react'

export default function Login() {
  const { login, user } = useApp()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { email: 'admin@taskmaster.dev', password: 'password123' } })

  // Already logged in → go home
  if (user) return <Navigate to="/" replace />

  const onSubmit = async (data) => {
    setServerError('')
    await new Promise(r => setTimeout(r, 800)) // Simulate API call
    // Hardcoded demo credentials
    if (data.email === 'admin@taskmaster.dev' && data.password === 'password123') {
      login({ name: 'Admin User', email: data.email, role: 'Admin' })
      navigate('/')
    } else {
      setServerError('Invalid email or password. Use the pre-filled credentials.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 to-purple-50 dark:from-gray-950 dark:to-gray-900 p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-brand-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg shadow-brand-500/30">
            T
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Welcome back</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Sign in to TaskMaster</p>
        </div>

        {/* Card */}
        <div className="card p-8 shadow-xl">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              })}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
            />

            {serverError && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                <p className="text-sm text-red-600 dark:text-red-400">{serverError}</p>
              </div>
            )}

            <Button type="submit" className="w-full justify-center" isLoading={isSubmitting}>
              Sign in
            </Button>
          </form>

          <div className="mt-5 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-xs text-gray-500 dark:text-gray-400">
            <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">Demo credentials pre-filled:</p>
            <p>Email: admin@taskmaster.dev</p>
            <p>Password: password123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
