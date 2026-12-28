import { Sparkles } from 'lucide-react'

type EmptyTabProps = {
  /** Name of the section still to be filled in. */
  title: string
}

/**
 * Placeholder for Sci. Com. tabs that have no content yet.
 */
export function EmptyTab({ title }: EmptyTabProps) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
      <Sparkles className="mx-auto h-6 w-6 text-muted-foreground" aria-hidden />
      <p className="mt-3 text-base font-semibold text-foreground">{title} — coming soon</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Content for this section will be added here.
      </p>
    </div>
  )
}
