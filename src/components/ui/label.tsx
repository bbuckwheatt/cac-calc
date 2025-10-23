import { LabelHTMLAttributes } from 'react'

export function Label(props: LabelHTMLAttributes<HTMLLabelElement>) {
  const { className = '', ...rest } = props
  return <label className={`text-sm font-medium text-slate-700 ${className}`} {...rest} />
}

export default Label


