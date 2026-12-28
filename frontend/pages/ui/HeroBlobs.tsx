type HeroBlobsProps = {
  /** Hero band background color (hex). */
  bg: string
  /** Drifting bubble color (hex). */
  bubble: string
}

type Bubble = {
  pos: string
  anim: string
  opacity: number
  duration?: string
  delay?: string
}

/** Seven bubbles with different wandering paths, sizes and rhythms. */
const BUBBLES: Bubble[] = [
  { pos: 'left-[-6%] top-[-12%] h-80 w-80', anim: 'hero-bubble--1', opacity: 0.45 },
  { pos: 'left-[30%] top-[40%] h-64 w-64', anim: 'hero-bubble--2', opacity: 0.35 },
  { pos: 'left-[70%] top-[8%] h-96 w-96', anim: 'hero-bubble--3', opacity: 0.4 },
  { pos: 'left-[12%] top-[55%] h-72 w-72', anim: 'hero-bubble--4', opacity: 0.5 },
  { pos: 'left-[50%] top-[-18%] h-56 w-56', anim: 'hero-bubble--2', opacity: 0.3, duration: '28s', delay: '-18s' },
  { pos: 'left-[85%] top-[55%] h-80 w-80', anim: 'hero-bubble--1', opacity: 0.35, duration: '30s', delay: '-12s' },
  { pos: 'left-[42%] top-[70%] h-64 w-64', anim: 'hero-bubble--3', opacity: 0.45, duration: '22s', delay: '-7s' },
]

/**
 * Animated hero background: solid color base and blurred bubbles
 * drifting freely across the whole band in pseudo-random directions.
 */
export function HeroBlobs({ bg, bubble }: HeroBlobsProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ backgroundColor: bg }} aria-hidden />
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className={`hero-bubble ${b.anim} ${b.pos}`}
          style={{
            backgroundColor: bubble,
            opacity: b.opacity,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
          aria-hidden
        />
      ))}
    </>
  )
}
