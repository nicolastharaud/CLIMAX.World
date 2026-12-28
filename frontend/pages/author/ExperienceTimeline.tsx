import { ExternalLink } from 'lucide-react'
import { EXPERIENCE, type ExperienceItem } from './data'
import { cn } from '../../lib/shadcn/utils'

const KIND_STYLES: Record<ExperienceItem['kind'], string> = {
  PhD: 'bg-[#FB8500] text-white',
  Internship: 'bg-[#3A86FF] text-white',
  'Summer School': 'bg-[#FFB703] text-black',
  Volunteer: 'bg-[#D25A00] text-white',
  Other: 'bg-muted text-foreground',
}

const DOT_STYLES: Record<ExperienceItem['kind'], string> = {
  PhD: 'bg-[#FB8500]',
  Internship: 'bg-[#3A86FF]',
  'Summer School': 'bg-[#FFB703]',
  Volunteer: 'bg-[#D25A00]',
  Other: 'bg-muted-foreground',
}

/** Vertical timeline of research and field experience, most recent first. */
export function ExperienceTimeline() {
  return (
    <ol className="flex flex-col gap-0">
      {EXPERIENCE.map((item, i) => (
        <li key={`${item.org}-${item.period}`} className="relative flex gap-5 pb-8 last:pb-0">
          {/* Timeline rail + dot */}
          <div className="flex flex-col items-center">
            <span
              className={cn('mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full', DOT_STYLES[item.kind])}
              aria-hidden
            />
            {i < EXPERIENCE.length - 1 && (
              <span className="mt-1 w-px flex-1 bg-border" aria-hidden />
            )}
          </div>

          <div className="flex flex-1 flex-col gap-1.5 rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
                  KIND_STYLES[item.kind],
                )}
              >
                {item.kind}
              </span>
              <span className="text-xs font-medium text-foreground/60">{item.period}</span>
            </div>
            <h3 className="text-base font-bold tracking-tight text-foreground">{item.org}</h3>
            <p className="text-sm font-semibold text-foreground/80">{item.role}</p>
            {item.location && (
              <p className="text-xs text-foreground/60">{item.location}</p>
            )}
            <p className="mt-1 text-sm leading-relaxed text-foreground/70">{item.description}</p>
            {item.link && (
              <a
                href={item.link.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                {item.link.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
