import { ButtonHTMLAttributes, forwardRef } from 'react'

type Variant = 'default' | 'outline' | 'ghost'
type Size = 'default' | 'icon'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'default', size = 'default', className = '', ...props }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none h-10 px-4 py-2'
    const variants: Record<Variant, string> = {
      default: 'bg-blue-600 text-white hover:bg-blue-700',
      outline: 'border border-slate-300 text-slate-800 hover:bg-slate-100',
      ghost: 'hover:bg-slate-100 text-slate-800',
    }
    const sizes: Record<Size, string> = {
      default: 'h-10 px-4 py-2',
      icon: 'h-9 w-9 p-0',
    }
    return (
      <button ref={ref} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
    )
  }
)

Button.displayName = 'Button'

export default Button


