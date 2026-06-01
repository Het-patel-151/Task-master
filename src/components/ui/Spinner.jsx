import { cn } from '../../utils/helpers'

export default function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-10 h-10' }
  return (
    <div className={cn('border-2 border-gray-200 border-t-brand-500 rounded-full animate-spin', sizes[size], className)} />
  )
}

export function FullPageSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] gap-3 text-gray-500">
      <Spinner size="lg" />
      <p className="text-sm">Loading...</p>
    </div>
  )
}
