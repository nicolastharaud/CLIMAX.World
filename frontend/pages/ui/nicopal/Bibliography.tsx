import { BookOpen, Quote } from 'lucide-react'

const REFERENCES = [
  {
    id: '[1]',
    text: "Crameri, F., Shephard, G.E. & Heron, P.J. 2020. 'The Misuse of Colour in Science Communication'. Nature Communications 11(1): 5444. doi:10.1038/s41467-020-19160-7.",
    href: 'https://www.nature.com/articles/s41467-020-19160-7',
  },
  {
    id: '[2]',
    text: "Kovesi, P. 2015. 'Good Colour Maps: How to Design Them'. arXiv:1509.03700.",
    href: 'https://arxiv.org/abs/1509.03700',
  },
  {
    id: '[3]',
    text: "Machado, G.M., Oliveira, M.M. & Fernandes, L.A.F. 2009. 'A Physiologically-based Model for Simulation of Color Vision Deficiency'. IEEE Transactions on Visualization and Computer Graphics 15(6): 1291–1298. doi:10.1109/TVCG.2009.113.",
    href: 'https://ieeexplore.ieee.org/document/5290741',
  },
  {
    id: '[4]',
    text: 'Light, A., and P. J.Bartlein (2004), The end of the rainbow? Color schemes for improved data graphics, Eos Trans. AGU, 85(40), 385–391, doi:10.1029/2004EO400002.',
    href: 'https://agupubs.onlinelibrary.wiley.com/doi/abs/10.1029/2004EO400002',
  },
]

/** Sections 4 and 5 of the README — reproduced verbatim. */
export function Bibliography() {
  return (
    <section id="bibliography" className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
      {/* Bibliography */}
      <div className="mb-12 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-foreground" aria-hidden />
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Bibliography</h2>
        </div>
        <ol className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 md:p-10">
          {REFERENCES.map((ref) => (
            <li key={ref.id} className="flex gap-4 text-sm leading-relaxed text-foreground">
              <span className="shrink-0 font-mono font-semibold text-foreground">{ref.id}</span>
              <span>
                {ref.text}{' '}
                <a
                  href={ref.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Paper link
                </a>
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Citation */}
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Citation</h2>
        <p className="max-w-2xl text-base text-foreground">
          If you use Nicopal in scientific publications, please cite the package.
        </p>
        <div className="flex items-start gap-4 rounded-2xl border-l-4 border-[#3A86FF] bg-card p-6 md:p-8">
          <Quote className="mt-1 h-5 w-5 shrink-0 text-foreground" aria-hidden />
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
              Suggested acknowledgement
            </p>
            <p className="text-base font-semibold italic text-foreground">
              This work uses the Nicopal colour palettes developed by Nicolas Tharaud.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
