import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { pageContainerClass } from './page-classes'

export function PageContainer({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn(pageContainerClass, className)}>{children}</div>
}

export function SectionBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-copy',
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
      {children}
    </span>
  )
}

export function PageHeading<T extends ElementType = 'h1'>({
  as,
  children,
  className,
  ...props
}: {
  as?: T
  children: ReactNode
  className?: string
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>) {
  const Comp = as ?? 'h1'
  return (
    <Comp
      className={cn('font-heading font-extrabold tracking-tight text-brand-ink', className)}
      {...props}
    >
      {children}
    </Comp>
  )
}
