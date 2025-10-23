import { ChangeEvent, HTMLAttributes, ReactNode } from 'react'

interface SelectProps {
  value?: string
  onValueChange?: (value: string) => void
  children: ReactNode
  className?: string
}

export function Select({ value, onValueChange, children, className = '' }: SelectProps) {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onValueChange?.(e.target.value)
  }
  return (
    <select
      value={value}
      onChange={handleChange}
      className={`h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    >
      {children}
    </select>
  )
}

export function SelectTrigger({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`relative ${className}`} {...rest} />
}

export function SelectValue() {
  return null
}

export function SelectContent({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`hidden ${className}`} {...rest}>{children}</div>
}

interface SelectItemProps extends HTMLAttributes<HTMLOptionElement> {
  value: string
  children: ReactNode
}
export function SelectItem({ value, children, className = '', ...rest }: SelectItemProps) {
  return <option value={value} className={className} {...rest}>{children}</option>
}

export default Select


