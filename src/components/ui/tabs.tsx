import { HTMLAttributes, ReactNode, createContext, useContext, useMemo, useState } from 'react'

type TabsContextValue = { value: string, setValue: (v: string) => void }
const TabsContext = createContext<TabsContextValue | null>(null)

interface TabsProps extends HTMLAttributes<HTMLDivElement> { defaultValue: string, children: ReactNode }
export function Tabs({ defaultValue, children, ...rest }: TabsProps) {
  const [value, setValue] = useState(defaultValue)
  const ctx = useMemo(() => ({ value, setValue }), [value])
  return <TabsContext.Provider value={ctx}><div {...rest}>{children}</div></TabsContext.Provider>
}

interface TabsListProps extends HTMLAttributes<HTMLDivElement> {}
export function TabsList(props: TabsListProps) {
  const { className = '', ...rest } = props
  return <div className={`inline-flex rounded-md bg-slate-100 p-1 ${className}`} {...rest} />
}

interface TabsTriggerProps extends HTMLAttributes<HTMLButtonElement> { value: string }
export function TabsTrigger({ className = '', value, ...props }: TabsTriggerProps) {
  const ctx = useContext(TabsContext)
  const active = ctx?.value === value
  return <button data-state={active ? 'active' : 'inactive'} className={`px-3 py-2 text-sm font-medium rounded-md ${active ? 'bg-white shadow' : 'text-slate-700 hover:bg-white/60'} ${className}`} onClick={() => ctx?.setValue(value)} {...props} />
}

interface TabsContentProps extends HTMLAttributes<HTMLDivElement> { value: string }
export function TabsContent({ value, className = '', ...rest }: TabsContentProps) {
  const ctx = useContext(TabsContext)
  if (ctx?.value !== value) return null
  return <div className={`${className}`} {...rest} />
}

export default Tabs


