import { EDUCATION } from './data'

/** Vertical timeline of education, most recent first. */
export function EducationTimeline() {
  return (
    <ol className="flex flex-col">
      {EDUCATION.map((item, i) => (
        <li key={`${item.school}-${item.period}`} className="relative flex gap-5 pb-6 last:pb-0">
          {/* Timeline rail + dot */}
          <div className="flex flex-col items-center">
            <span
              className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full bg-[#3A86FF]"
              aria-hidden
            />
            {i < EDUCATION.length - 1 && (
              <span className="mt-1 w-px flex-1 bg-border" aria-hidden />
            )}
          </div>

          <div className="flex flex-1 flex-col gap-1">
            <span className="text-xs font-medium text-foreground/60">{item.period}</span>
            <h3 className="text-base font-bold tracking-tight text-foreground">{item.school}</h3>
            <p className="text-sm font-semibold text-foreground/80">{item.degree}</p>
            {item.detail && (
              <p className="mt-0.5 text-sm leading-relaxed text-foreground/70">{item.detail}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
