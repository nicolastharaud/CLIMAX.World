import { ImagePlus, Type } from 'lucide-react'
import { cn } from '../../lib/shadcn/utils'

type PlaceholderProps = {
  label?: string
  variant?: 'image' | 'text'
  className?: string
}

/**
 * Clearly-marked drop zone where the user will later add their own
 * logos, backgrounds, images or copy.
 */
export function Placeholder({ label, variant = 'image', className }: PlaceholderProps) {
  const Icon = variant === 'image' ? ImagePlus : Type
  const defaultLabel =
    variant === 'image' ? 'Your image / background here' : 'Your text will go here'

  return (
    <div
      className={cn(
        'flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/40 p-8 text-center',
        className,
      )}
    >
      <Icon className="h-8 w-8 text-foreground/60" aria-hidden />
      <p className="max-w-xs text-sm font-medium tracking-wide text-foreground/70">
        {label ?? defaultLabel}
      </p>
    </div>
  )
}
