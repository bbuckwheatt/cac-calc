import { HTMLAttributes, TableHTMLAttributes } from 'react'

export function Table(props: TableHTMLAttributes<HTMLTableElement>) {
  const { className = '', ...rest } = props
  return <table className={`w-full caption-bottom text-sm ${className}`} {...rest} />
}

export function TableHeader(props: HTMLAttributes<HTMLTableSectionElement>) {
  const { className = '', ...rest } = props
  return <thead className={`${className}`} {...rest} />
}

export function TableBody(props: HTMLAttributes<HTMLTableSectionElement>) {
  const { className = '', ...rest } = props
  return <tbody className={`${className}`} {...rest} />
}

export function TableRow(props: HTMLAttributes<HTMLTableRowElement>) {
  const { className = '', ...rest } = props
  return <tr className={`border-b last:border-0 ${className}`} {...rest} />
}

export function TableHead(props: HTMLAttributes<HTMLTableCellElement>) {
  const { className = '', ...rest } = props
  return <th className={`h-10 px-4 text-left align-middle font-medium text-slate-600 ${className}`} {...rest} />
}

export function TableCell(props: HTMLAttributes<HTMLTableCellElement>) {
  const { className = '', ...rest } = props
  return <td className={`p-4 align-middle ${className}`} {...rest} />
}

export default Table


