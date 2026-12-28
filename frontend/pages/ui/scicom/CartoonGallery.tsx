import { useState } from 'react'
import { Languages, Maximize2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../../lib/shadcn/dialog'
import { cn } from '../../../lib/shadcn/utils'
import { CARTOONS, type Cartoon, type CartoonLang } from './cartoons'

type LangToggleProps = {
  lang: CartoonLang
  onChange: (lang: CartoonLang) => void
}

function LangToggle({ lang, onChange }: LangToggleProps) {
  const options: { value: CartoonLang; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'Français' },
  ]
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1"
      role="group"
      aria-label="Cartoon language"
    >
      <Languages className="ml-2 h-4 w-4 text-muted-foreground" aria-hidden />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={lang === o.value}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
            lang === o.value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function CartoonCard({ cartoon, lang }: { cartoon: Cartoon; lang: CartoonLang }) {
  const src = lang === 'en' ? cartoon.images.en : cartoon.images.fr
  const title = lang === 'en' ? cartoon.titleEn : cartoon.titleFr
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 text-left transition-all hover:-translate-y-1 hover:shadow-retool-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Open cartoon: ${title}`}
        >
          <div className="relative overflow-hidden rounded-xl border border-border bg-white">
            <img src={src} alt={title} className="w-full object-contain" loading="lazy" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/30 group-hover:opacity-100">
              <Maximize2 className="h-8 w-8 text-white" aria-hidden />
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold tracking-tight text-foreground">{title}</h3>
            <Maximize2
              className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
              aria-hidden
            />
          </div>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl p-4">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {lang === 'en' ? 'English version' : 'Version française'} — © Nicolas Tharaud
          </DialogDescription>
        </DialogHeader>
        <img src={src} alt={title} className="max-h-[75vh] w-full rounded-lg object-contain" />
      </DialogContent>
    </Dialog>
  )
}

export function CartoonGallery() {
  const [lang, setLang] = useState<CartoonLang>('en')
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Outreach schematics — click a cartoon to view it full size.
        </p>
        <LangToggle lang={lang} onChange={setLang} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARTOONS.map((c) => (
          <CartoonCard key={c.id} cartoon={c} lang={lang} />
        ))}
      </div>
    </div>
  )
}
