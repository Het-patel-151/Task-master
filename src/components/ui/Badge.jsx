import { cn } from '../../utils/helpers'

export default function Badge({ children, variant = 'gray', className = '' }) {
  return (
    <span className={cn('badge', `badge-${variant}`, className)}>
      {children}
    </span>
  )
}
