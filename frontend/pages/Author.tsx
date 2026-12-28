import { Link } from 'react-router-dom'
import { ArrowLeft, Briefcase, GraduationCap, Info, BookOpen } from 'lucide-react'
import { HeroBlobs } from './ui/HeroBlobs'
import { SECTION_THEMES } from './ui/sections'
import { PROFILE } from './author/data'
import { ProfileCard } from './author/ProfileCard'
import { ExperienceTimeline } from './author/ExperienceTimeline'
import { EducationTimeline } from './author/EducationTimeline'
import { LanguagesCard, PublicationsList } from './author/PublicationsAndExtras'

export default function Author() {
  return (
    <div>
      {/* Hero — author identity color, white typography like the other bands */}
      <section className="relative overflow-hidden">
        <HeroBlobs
          bg={SECTION_THEMES['/author']!.heroBg}
          bubble={SECTION_THEMES['/author']!.heroBubble}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-6 pt-6 pb-12 text-white md:pt-10">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Author
          </h1>
          <p className="max-w-xl text-2xl font-semibold md:text-3xl">{PROFILE.name}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Sidebar: profile card + languages */}
          <div className="flex flex-col gap-10">
            <ProfileCard />
            <LanguagesCard />
          </div>

          {/* Main column: bio, experience, education, publications */}
          <div className="flex flex-col gap-14 lg:col-span-2">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Info className="h-5 w-5 text-foreground" aria-hidden />
                <h2 className="text-2xl font-bold tracking-tight text-foreground">About Me</h2>
              </div>
              <p className="rounded-2xl border border-border bg-card p-6 text-base leading-relaxed text-foreground/80">
                {PROFILE.bio}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-foreground" aria-hidden />
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Experience</h2>
              </div>
              <ExperienceTimeline />
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-foreground" aria-hidden />
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Education</h2>
              </div>
              <EducationTimeline />
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-foreground" aria-hidden />
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Publications &amp; Communications
                </h2>
              </div>
              <PublicationsList />
            </div>
          </div>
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
