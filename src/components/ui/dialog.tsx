import { HTMLAttributes, ReactNode, createContext, useContext, isValidElement, cloneElement } from 'react'

interface DialogContextValue { open: boolean, setOpen: (open: boolean) => void }
const DialogContext = createContext<DialogContextValue | null>(null)

interface DialogProps { open: boolean, onOpenChange: (open: boolean) => void, children: ReactNode }
export function Dialog({ open, onOpenChange, children }: DialogProps) {
  return <DialogContext.Provider value={{ open, setOpen: onOpenChange }}>{children}</DialogContext.Provider>
}

export function DialogTrigger({ asChild, children }: { asChild?: boolean, children: ReactNode }) {
  const ctx = useContext(DialogContext)
  if (!ctx) return <>{children}</>
  const handleClick = (e: any) => {
    const el = e?.currentTarget
    if (typeof el?.blur === 'function') el.blur()
    ctx.setOpen(true)
  }
  if (asChild && isValidElement(children)) {
    const child: any = children
    const onClickMerged = (e: any) => {
      child.props?.onClick?.(e)
      handleClick(e)
    }
    return cloneElement(child, { onClick: onClickMerged })
  }
  return <button onClick={handleClick}>{children}</button>
}

export function DialogContent({ className = '', children }: { className?: string, children: ReactNode }) {
  const ctx = useContext(DialogContext)
  if (!ctx?.open) return null
  const onBackdrop = () => ctx.setOpen(false)
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${className}`}>
      <div className="fixed inset-0 bg-black/40" onClick={onBackdrop} />
      <div className="relative z-10 w-full max-w-lg rounded-lg border bg-white p-6 shadow-lg">
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mb-4 ${className}`} {...rest} />
}
export function DialogFooter({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mt-6 flex justify-end gap-2 ${className}`} {...rest} />
}
export function DialogTitle({ className = '', ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={`text-lg font-semibold ${className}`} {...rest} />
}
export function DialogDescription({ className = '', ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={`text-sm text-slate-600 ${className}`} {...rest} />
}

export default Dialog


