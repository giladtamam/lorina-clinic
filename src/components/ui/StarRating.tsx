import { Star } from 'lucide-react'
import { cn } from '../../lib/utils'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function StarRating({
  rating,
  maxRating = 5,
  size = 'md',
  className,
}: StarRatingProps) {
  return (
    <div className={cn('flex gap-0.5', className)}>
      {Array.from({ length: maxRating }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'transition-colors',
            i < rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-sand-200 text-sand-200',
            {
              'w-3 h-3': size === 'sm',
              'w-4 h-4': size === 'md',
              'w-5 h-5': size === 'lg',
            }
          )}
        />
      ))}
    </div>
  )
}
