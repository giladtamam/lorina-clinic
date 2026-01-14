import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  href?: string
  external?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading,
      leftIcon,
      rightIcon,
      href,
      external,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      'inline-flex items-center justify-center gap-2 font-hebrew font-medium rounded-lg transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      {
        // Variants
        'bg-sage-600 text-white hover:bg-sage-700 focus:ring-sage-500':
          variant === 'primary',
        'bg-sand-200 text-sage-800 hover:bg-sand-300 focus:ring-sand-400':
          variant === 'secondary',
        'border-2 border-sage-600 text-sage-600 hover:bg-sage-50 focus:ring-sage-500':
          variant === 'outline',
        'text-sage-600 hover:bg-sage-50 focus:ring-sage-500':
          variant === 'ghost',
        'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500':
          variant === 'danger',
        // Sizes
        'px-3 py-1.5 text-sm': size === 'sm',
        'px-5 py-2.5 text-base': size === 'md',
        'px-8 py-3.5 text-lg': size === 'lg',
      },
      className
    )

    const content = (
      <>
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!isLoading && rightIcon}
        {children}
        {!isLoading && leftIcon}
      </>
    )

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={baseStyles}
          >
            {content}
          </a>
        )
      }
      return (
        <Link to={href} className={baseStyles}>
          {content}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        className={baseStyles}
        disabled={disabled || isLoading}
        {...props}
      >
        {content}
      </button>
    )
  }
)

Button.displayName = 'Button'
