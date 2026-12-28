import { Quote } from 'lucide-react'

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-foreground underline underline-offset-4 hover:opacity-80"
    >
      {children}
    </a>
  )
}

/** Section 1 of the README — reproduced verbatim. */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground">About the library</h2>

      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 text-base leading-relaxed text-foreground md:p-10">
        <p>
          <strong>Nicopal</strong> provides perceptually uniform and colour-vision-deficiency-friendly
          colour palettes for scientific data visualisation. Inspired by the work of{' '}
          <strong>Fabio Crameri</strong> [1], these palettes are designed to represent data as
          faithfully as possible. They comprise both palettes specifically developed for particular
          types of colour vision deficiency and palettes that are perceptually accessible across the
          full spectrum of colour vision. Their design follows the perceptual uniformity guidelines
          of <strong>Peter Kovesi</strong> [2] and uses the colour-vision deficiency simulation model
          of <strong>Machado et al.</strong> [3]. They are also part of the broader effort, initiated
          as early as 2004 by <strong>Light &amp; Bartlein</strong> [4], to move away from
          rainbow-type colourmaps, which are known to introduce perceptual artefacts and mislead
          interpretation.
        </p>
        <p>
          However, this package offers you the possibility to easily manipulate colourmaps with
          practical functions to design your best scientific colour-blind-friendly figures! For more
          context on colourmap best practices, see the{' '}
          <ExternalLink href="https://s-ink.org/colour-map-guideline">
            colourmap selection flowchart
          </ExternalLink>{' '}
          and the work of{' '}
          <ExternalLink href="https://jfly.uni-koeln.de/color/">Masataka Okabe &amp; Kei Ito</ExternalLink>.
        </p>
        <blockquote className="flex items-start gap-4 border-l-4 border-[#3A86FF] pl-5">
          <Quote className="mt-1 h-5 w-5 shrink-0 text-foreground" aria-hidden />
          <p className="text-lg font-semibold italic text-foreground">
            Developed by a protanope (red colour deficiency) PhD student, for everyone.
          </p>
        </blockquote>
      </div>
    </section>
  )
}
