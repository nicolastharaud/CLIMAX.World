import { Link } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { Placeholder } from './Placeholder'
import { HeroBlobs } from './HeroBlobs'
import { type SectionTheme } from './sections'
import { cn } from '../../lib/shadcn/utils'

type EmptySectionProps = {
  title: string
  /** Optional override for the banner heading, without changing nav / card labels. */
  headingTitle?: string
  intro: string
  theme: SectionTheme
}

/**
 * Template for the content sections still being filled in. Everything is
 * placeholder for now — real copy, images and layout blocks will replace
 * these blocks later.
 */
export function EmptySection({ title, headingTitle, intro, theme }: EmptySectionProps) {
  return (
    <div>
      {/* Hero — section identity color with wandering bubbles */}
      <section className="relative overflow-hidden">
        <HeroBlobs bg={theme.heroBg} bubble={theme.heroBubble} />
        <div
          className={cn(
            'relative mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-6 pb-12 md:pt-10 text-white',
          )}
        >
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            {headingTitle ?? title}
          </h1>
          <p className={cn('max-w-xl text-base leading-relaxed md:text-lg', 'text-white/80')}>{intro}</p>
        </div>
      </section>

      {/* Placeholder content blocks */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-10 flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-foreground" aria-hidden />
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Coming soon</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <Placeholder variant="text" label={`Content for “${title}” will be added here`} />
          <Placeholder variant="image" label={`${title} — visual / background`} />
        </div>
        <div className="mt-8">
          <Placeholder
            variant="image"
            label="Full-width banner — logo, artwork or photography"
            className="min-h-[320px]"
          />
        </div>
        <div className="mt-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  )
}
