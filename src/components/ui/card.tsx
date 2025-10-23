import { HTMLAttributes } from 'react'

export function Card(props: HTMLAttributes<HTMLDivElement>) {
  const { className = '', ...rest } = props
  return <div className={`rounded-lg border border-slate-200 bg-white shadow-sm ${className}`} {...rest} />
}

export function CardHeader(props: HTMLAttributes<HTMLDivElement>) {
  const { className = '', ...rest } = props
  return <div className={`p-6 ${className}`} {...rest} />
}

export function CardTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  const { className = '', ...rest } = props
  return <h3 className={`text-lg font-semibold leading-none tracking-tight ${className}`} {...rest} />
}

export function CardDescription(props: HTMLAttributes<HTMLParagraphElement>) {
  const { className = '', ...rest } = props
  return <p className={`text-sm text-slate-600 ${className}`} {...rest} />
}

export function CardContent(props: HTMLAttributes<HTMLDivElement>) {
  const { className = '', ...rest } = props
  return <div className={`p-6 pt-0 ${className}`} {...rest} />
}

export default Card


