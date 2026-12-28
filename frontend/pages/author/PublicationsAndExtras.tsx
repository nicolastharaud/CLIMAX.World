import { ExternalLink, Languages } from 'lucide-react'
import { LANGUAGES, PUBLICATIONS } from './data'

/** Publications and conference contributions list. */
export function PublicationsList() {
  return (
    <ul className="flex flex-col gap-4">
      {PUBLICATIONS.map((pub) => (
        <li key={pub.title} className="flex flex-col gap-1.5 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#FB8500] px-2.5 py-0.5 text-[11px] font-semibold text-white">
              {pub.year}
            </span>
          </div>
          <h3 className="text-sm font-bold leading-snug text-foreground">{pub.title}</h3>
          <p className="text-sm leading-relaxed text-foreground/70">{pub.detail}</p>
          {pub.link && (
            <a
              href={pub.link.url}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              {pub.link.label}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

/** Languages card. */
export function LanguagesCard() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-2">
        <Languages className="h-5 w-5 text-foreground" aria-hidden />
        <h3 className="text-lg font-bold tracking-tight text-foreground">Languages</h3>
      </div>
      <ul className="flex flex-col gap-2">
        {LANGUAGES.map((l) => (
          <li key={l.language} className="flex items-baseline justify-between gap-4 text-sm">
            <span className="font-semibold text-foreground">{l.language}</span>
            <span className="text-foreground/70">{l.level}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
