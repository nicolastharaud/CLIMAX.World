import { CloudDownload, ExternalLink, Github, Package } from 'lucide-react'
import poster from '../assets/Nicopal_Poster.png'
import { HeroBlobs } from './ui/HeroBlobs'
import { About } from './ui/nicopal/About'
import { Palettes } from './ui/nicopal/Palettes'
import { Usage } from './ui/nicopal/Usage'
import { Bibliography } from './ui/nicopal/Bibliography'

const REPOS = [
  { href: 'https://pypi.org/project/nicopal/', label: 'PyPI', icon: Package },
  { href: 'https://github.com/nicolastharaud/Nicopal', label: 'GitHub', icon: Github },
  { href: 'https://anaconda.org/conda-forge/nicopal', label: 'conda-forge', icon: CloudDownload },
]

export default function Nicopal() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden text-white">
        <HeroBlobs bg="#3A86FF" bubble="#00E9FF" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-6 pb-12 md:pt-10">
          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">Nicopal</h1>
          <p className="text-xl font-medium text-white/90 md:text-2xl">
            Colour palettes designed for everyone
          </p>

          {/* Install */}
          <div className="mt-2 w-fit rounded-lg border border-white/25 bg-black/40 px-4 py-3 font-mono text-sm text-white">
            <span className="select-none text-white/50">$ </span>pip install nicopal
          </div>

          {/* Repo links */}
          <div className="mt-2 flex flex-wrap gap-3">
            {REPOS.map((repo) => {
              const Icon = repo.icon
              return (
                <a
                  key={repo.href}
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black/40"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {repo.label}
                  <ExternalLink className="h-3.5 w-3.5 text-white/70" aria-hidden />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Poster */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Poster</h2>
        <figure className="overflow-hidden rounded-2xl border border-border bg-white shadow-retool-lg">
          <img
            src={poster}
            alt="Nicopal poster — colorblind-friendly scientific palettes, with Sequential, Diverging and Other palette families, examples and usage"
            className="w-full"
          />
        </figure>
        <p className="mt-3 text-xs font-medium text-foreground/60">
        </p>
      </section>

      {/* README content */}
      <About />
      <Palettes />
      <Usage />
      <Bibliography />

      {/* Publication corner */}
      <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Publication</h2>
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <p className="text-base font-semibold text-foreground">Nothing published yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-foreground/70">
            Upcoming publications related to Nicopal will be announced here.
          </p>
        </div>
      </section>
    </div>
  )
}
