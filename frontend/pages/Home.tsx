import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Earth, Palette, PersonStanding, Settings } from 'lucide-react'
import { HeroBlobs } from './ui/HeroBlobs'
import { BusinessCard } from './ui/BusinessCard'
import { SITE_NAME } from './ui/nav'
import { cn } from '../lib/shadcn/utils'
import logo from '../assets/New_Logo_CLIMAX_World_Sceageus.png'

const SECTIONS = [
  {
    to: '/oligocene',
    title: 'Oligocene',
    icon: Earth,
    accent: 'bg-[#00E9FF]',
  },
  {
    to: '/nicopal',
    title: 'Nicopal',
    icon: Palette,
    accent: 'bg-[#3A86FF]',
  },
  {
    to: '/sci-com',
    title: 'Sci. Com.',
    icon: Settings,
    accent: 'bg-[#FFB703]',
  },
  {
    to: '/author',
    title: 'Author',
    icon: PersonStanding,
    accent: 'bg-[#FB8500]',
  },
]

export default function Home() {
  const cardRef = useRef<HTMLDivElement>(null)

  // Scroll to the visual business card; the card logo does the spinning.
  function handleLogoClick() {
    window.dispatchEvent(new CustomEvent('climax:spin-logo'))
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div>
      {/* Hero — navy base, cyan bubbles, logo top-right */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <HeroBlobs bg="#000080" bubble="#00E9FF" />
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="View the site business card"
          className="absolute right-6 top-6 z-10 cursor-pointer transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-10 md:top-10"
        >
          <img
            src={logo}
            alt={`${SITE_NAME} logo`}
            className="h-[clamp(5rem,14vw,11rem)] w-[clamp(5rem,14vw,11rem)] rounded-xl border border-white/25 bg-white object-contain shadow-retool-sm"
          />
        </button>
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 pt-6 pb-12 md:pt-10">
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            {SITE_NAME}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            Climate Learning Innovation Methods Accessibility & eXchange
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/oligocene"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85"
            >
              Start exploring
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* Section cards */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-2">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Explore</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((s) => {
            const Icon = s.icon
            return (
              <Link
                key={s.to}
                to={s.to}
                className="group flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-retool-lg"
              >
                <div
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-xl text-white',
                    s.accent,
                  )}
                >
                  <Icon className="h-6 w-6 text-black" aria-hidden />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">{s.title}</h3>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  Open
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Visual business card — drifting letters and corner sections */}
      <section ref={cardRef} className="mx-auto max-w-6xl px-6 pb-16 scroll-mt-8 md:pb-24">
        <BusinessCard />
      </section>
    </div>
  )
}
