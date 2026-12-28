import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { HeroBlobs } from './ui/HeroBlobs'
import { cn } from '../lib/shadcn/utils'
import { SECTION_THEMES } from './ui/sections'
import { CartoonGallery } from './ui/scicom/CartoonGallery'
import { EmptyTab } from './ui/scicom/EmptyTab'

const TABS = [
  { id: 'bibliography', label: 'Bibliography' },
  { id: 'cartoon', label: 'Cartoon' },
  { id: 'data', label: 'Data' },
  { id: 'figures', label: 'Figures' },
  { id: 'scripts', label: 'Scripts' },
  { id: 'tool', label: 'Tools' },
] as const

type TabId = (typeof TABS)[number]['id']

export default function SciCom() {
  const [activeTab, setActiveTab] = useState<TabId>('cartoon')
  const theme = SECTION_THEMES['/sci-com']!

  return (
    <div>
      {/* Hero — section identity color with wandering bubbles */}
      <section className="relative overflow-hidden">
        <HeroBlobs bg={theme.heroBg} bubble={theme.heroBubble} />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-6 pb-12 text-white md:pt-10">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Science Communication
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            Scientific initiatives and tools.
          </p>
        </div>
      </section>

      {/* Interactive section tabs */}
      <section className="mx-auto max-w-6xl px-6 pt-10">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Science Communication sections"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                activeTab === tab.id
                  ? 'bg-[#FFB703] text-black'
                  : 'border border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-8" role="tabpanel">
          {activeTab === 'cartoon' && <CartoonGallery />}
          {activeTab === 'figures' && <EmptyTab title="Figures" />}
          {activeTab === 'scripts' && <EmptyTab title="Scripts" />}
          {activeTab === 'data' && <EmptyTab title="Data" />}
          {activeTab === 'bibliography' && <EmptyTab title="Bibliography" />}
          {activeTab === 'tool' && <EmptyTab title="Tool" />}
        </div>
      </section>

      {/* Back home */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to Home
        </Link>
      </section>
    </div>
  )
}
