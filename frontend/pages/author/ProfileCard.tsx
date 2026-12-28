import { Linkedin, Palette, Github, MapPin } from 'lucide-react'
import { PROFILE } from './data'
import photo from '../../assets/photo_profil2.jpg'

const LINK_ICONS = [Linkedin, Palette, Github] as const

/** Left-hand profile card: orange band behind photo, links below on card. */
export function ProfileCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-retool-sm">
      <div className="h-24 bg-[#FB8500]" />
      <div className="flex flex-col gap-3 px-6 pb-6">
        <img
          src={photo}
          alt={`Portrait of ${PROFILE.name}`}
          className="relative -mt-16 h-44 w-36 rounded-2xl border-4 border-card object-cover shadow-retool-sm"
          style={{ objectPosition: '50% 28%' }}
        />
        <div>
          <p className="text-lg font-bold tracking-tight text-foreground">{PROFILE.name}</p>
          <p className="mt-1 text-sm text-foreground/70">{PROFILE.role}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-foreground/60">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {PROFILE.location}
          </p>
        </div>
        <div className="mt-2 flex flex-col gap-2">
          {PROFILE.links.map((link, i) => {
            const Icon = LINK_ICONS[i] ?? Github
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                <Icon className="h-4 w-4" aria-hidden />
                {link.label}
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}
