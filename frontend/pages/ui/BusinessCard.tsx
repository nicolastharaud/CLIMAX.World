import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/New_Logo_CLIMAX_World_Sceageus.png'
import './spin-once.css'

/** Letters of the site name with their dedicated colors. */
const LETTERS: { ch: string; homeIndex: number; color: string }[] = [
  { ch: 'C', homeIndex: 0, color: '#E69F00' },
  { ch: 'L', homeIndex: 1, color: '#56B4E9' },
  { ch: 'I', homeIndex: 2, color: '#009E73' },
  { ch: 'M', homeIndex: 3, color: '#F0E442' },
  { ch: 'A', homeIndex: 4, color: '#CC79A7' },
  { ch: 'X', homeIndex: 5, color: '#D55E00' },
  { ch: 'W', homeIndex: 7, color: '#0072B2' },
  { ch: 'o', homeIndex: 8, color: '#0072B2' },
  { ch: 'r', homeIndex: 9, color: '#0072B2' },
  { ch: 'l', homeIndex: 10, color: '#0072B2' },
  { ch: 'd', homeIndex: 11, color: '#0072B2' },
]

/** The four sections, one per corner of the card (percent positions). */
const CORNERS: {
  to: string
  label: string
  left: string
  top: string
  delay: number
  bg: string
  fg: string
}[] = [
  { to: '/oligocene', label: 'Oligocene', left: '8%', top: '10%', delay: 0, bg: '#00E9FF', fg: '#000000' },
  { to: '/nicopal', label: 'Nicopal', left: '92%', top: '10%', delay: 0.12, bg: '#3A86FF', fg: '#FFFFFF' },
  { to: '/sci-com', label: 'Sci. Com.', left: '8%', top: '90%', delay: 0.24, bg: '#FFB703', fg: '#FFFFFF' },
  { to: '/author', label: 'Author', left: '92%', top: '90%', delay: 0.36, bg: '#FB8500', fg: '#FFFFFF' },
]

/** Constant cruise speed of the letters, in px/s. */
const SPEED = 30
const GATHER_MS = 10000
const CORNERS_MS = 10000

type LetterState = {
  ch: string
  homeIndex: number
  color: string
  x: number
  y: number
  w: number
  h: number
  vx: number
  vy: number
  homeX: number
  el: HTMLSpanElement | null
}

function randomVelocity() {
  const angle = Math.random() * Math.PI * 2
  return { vx: Math.cos(angle) * SPEED, vy: Math.sin(angle) * SPEED }
}

export function BusinessCard() {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLButtonElement>(null)
  const logoImgRef = useRef<HTMLImageElement>(null)
  const lettersRef = useRef<LetterState[]>([])
  const elsRef = useRef<(HTMLSpanElement | null)[]>([])
  const glowElsRef = useRef<(HTMLDivElement | null)[]>([])
  const glowSizeRef = useRef(0)
  const modeRef = useRef<'float' | 'gather'>('float')
  const gatherTimer = useRef<number | undefined>(undefined)
  const cornersTimer = useRef<number | undefined>(undefined)
  // Corners appear only while "gathered", then hide again after 10s.
  const [gathered, setGathered] = useState(false)

  /** Click: gather letters for 5s and reveal corners for 10s. */
  function handleLogoClick() {
    modeRef.current = 'gather'
    setGathered(true)
    window.clearTimeout(gatherTimer.current)
    gatherTimer.current = window.setTimeout(() => {
      modeRef.current = 'float'
      // Relaunch the letters in fresh random directions at constant speed.
      for (const L of lettersRef.current) {
        const v = randomVelocity()
        L.vx = v.vx
        L.vy = v.vy
      }
    }, GATHER_MS)
    window.clearTimeout(cornersTimer.current)
    cornersTimer.current = window.setTimeout(() => setGathered(false), CORNERS_MS)
  }

  /** Spinning entrance: fast start, smooth ease-out to a stop. */
  useEffect(() => {
    let raf = 0
    const spinLogo = () => {
      const el = logoImgRef.current
      if (!el) return
      cancelAnimationFrame(raf)
      const duration = 2200
      const totalTurns = 3 * 360
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - t, 3) // ease-out cubic
        el.style.transform = `rotateY(${totalTurns * eased}deg)`
        if (t < 1) {
          raf = requestAnimationFrame(step)
        } else {
          el.style.transform = ''
        }
      }
      raf = requestAnimationFrame(step)
    }
    window.addEventListener('climax:spin-logo', spinLogo)
    return () => {
      window.removeEventListener('climax:spin-logo', spinLogo)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Physics loop: constant speed, direction changes only on collisions.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    lettersRef.current = LETTERS.map((l, i) => {
      const { vx, vy } = randomVelocity()
      return {
        ...l,
        x: 40 + Math.random() * 400,
        y: 40 + Math.random() * 240,
        w: 0,
        h: 0,
        vx,
        vy,
        homeX: 0,
        el: elsRef.current[i] ?? null,
      }
    })

    let raf = 0
    let last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const W = container.clientWidth
      const H = container.clientHeight
      const letters = lettersRef.current
      const logoR = (logoRef.current?.offsetWidth ?? 160) / 2 + 10
      const cx = W / 2
      const cy = H / 2

      if (W > 0 && H > 0) {
        // Home row layout: real glyph widths + spacing that scales with the
        // font size, so letters never overlap on large screens either.
        const widths = letters.map((L) => L.w)
        const avgW = widths.reduce((a, b) => a + b, 0) / (widths.length || 1)
        const gap = Math.max(10, (avgW || 24) * 0.35)
        const spaceGap = (avgW || 24) * 0.9
        const total = letters.reduce((a, L) => a + L.w + gap, 0) + spaceGap
        const homeY = H * 0.82
        let cursor = cx - total / 2
        for (const L of letters) {
          L.homeX = cursor
          cursor += L.w + gap
          if (L.homeIndex === 5) cursor += spaceGap
        }

        for (const L of letters) {
          if (L.el && L.w === 0) {
            L.w = L.el.offsetWidth
            L.h = L.el.offsetHeight
          }
          if (modeRef.current === 'gather') {
            const tx = L.homeX
            const k = Math.min(1, dt * 6)
            L.x += (tx - L.x) * k
            L.y += (homeY - L.y) * k
          } else {
            L.x += L.vx * dt
            L.y += L.vy * dt

            // Walls — bounce, keep speed
            if (L.x < 0) {
              L.x = 0
              L.vx = Math.abs(L.vx)
            } else if (L.x + L.w > W) {
              L.x = W - L.w
              L.vx = -Math.abs(L.vx)
            }
            if (L.y < 0) {
              L.y = 0
              L.vy = Math.abs(L.vy)
            } else if (L.y + L.h > H) {
              L.y = H - L.h
              L.vy = -Math.abs(L.vy)
            }

            // Central logo — circular obstacle
            const lcx = L.x + L.w / 2
            const lcy = L.y + L.h / 2
            const r = (L.w + L.h) / 4
            const dx = lcx - cx
            const dy = lcy - cy
            const dist = Math.hypot(dx, dy)
            if (dist < logoR + r && dist > 0) {
              const nx = dx / dist
              const ny = dy / dist
              const dot = L.vx * nx + L.vy * ny
              if (dot < 0) {
                L.vx -= 2 * dot * nx
                L.vy -= 2 * dot * ny
              }
              L.x = cx + nx * (logoR + r) - L.w / 2
              L.y = cy + ny * (logoR + r) - L.h / 2
            }
          }
        }

        // Letter vs letter — elastic bounces, equal masses
        if (modeRef.current === 'float') {
          for (let i = 0; i < letters.length; i++) {
            for (let j = i + 1; j < letters.length; j++) {
              const A = letters[i]!
              const B = letters[j]!
              const ra = (A.w + A.h) / 4
              const rb = (B.w + B.h) / 4
              const dx = B.x + B.w / 2 - (A.x + A.w / 2)
              const dy = B.y + B.h / 2 - (A.y + A.h / 2)
              const dist = Math.hypot(dx, dy)
              const min = ra + rb
              if (dist < min && dist > 0) {
                const nx = dx / dist
                const ny = dy / dist
                const overlap = (min - dist) / 2
                A.x -= nx * overlap
                A.y -= ny * overlap
                B.x += nx * overlap
                B.y += ny * overlap
                const rel = (A.vx - B.vx) * nx + (A.vy - B.vy) * ny
                if (rel > 0) {
                  A.vx -= rel * nx
                  A.vy -= rel * ny
                  B.vx += rel * nx
                  B.vy += rel * ny
                }
              }
            }
          }
          // Renormalize to constant speed after collisions.
          for (const L of letters) {
            const sp = Math.hypot(L.vx, L.vy)
            if (sp > 0.001) {
              L.vx = (L.vx / sp) * SPEED
              L.vy = (L.vy / sp) * SPEED
            }
          }
        }

        for (const L of letters) {
          if (L.el) L.el.style.transform = `translate(${L.x}px, ${L.y}px)`
        }

        // Each letter carries its own color glow, always centered on it.
        const glowSize = glowSizeRef.current || (glowElsRef.current[0]?.offsetWidth ?? 0)
        glowSizeRef.current = glowSize
        if (glowSize > 0) {
          glowElsRef.current.forEach((g, i) => {
            const L = letters[i]!
            if (g) {
              g.style.transform = `translate(${L.x + L.w / 2 - glowSize / 2}px, ${
                L.y + L.h / 2 - glowSize / 2
              }px)`
            }
          })
        }
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    // Re-measure letter sizes once the Sceageus font has finished loading,
    // so collisions and the home row use the real glyph widths.
    document.fonts.ready.then(() => {
      for (const L of lettersRef.current) {
        if (L.el) {
          L.w = L.el.offsetWidth
          L.h = L.el.offsetHeight
        }
      }
    })

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(gatherTimer.current)
      window.clearTimeout(cornersTimer.current)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl border-2 border-foreground shadow-retool-lg"
    >
      {/* Theme-adaptive background — black in dark mode, white in light mode */}
      <div className="absolute inset-0 bg-background" aria-hidden />
      {LETTERS.map((l, i) => (
        <div
          key={l.homeIndex}
          ref={(el) => {
            glowElsRef.current[i] = el
          }}
          className="card-glow absolute left-0 top-0 z-0 h-28 w-28 rounded-full md:h-36 md:w-36"
          style={{ backgroundColor: l.color, opacity: gathered ? 0 : 0.7 }}
          aria-hidden
        />
      ))}

      {/* Drifting letters — click the logo to gather them for 5 seconds */}
      {LETTERS.map((l, i) => (
        <span
          key={l.homeIndex}
          ref={(el) => {
            elsRef.current[i] = el
          }}
          className="card-letter z-[2] text-2xl md:text-4xl"
          style={{ color: l.color }}
          aria-hidden
        >
          {l.ch}
        </span>
      ))}

      {/* Corner sections — emerge from behind the logo while gathered */}
      {CORNERS.map((c) => (
        <Link
          key={c.to}
          to={c.to}
          className="card-corner z-[1] rounded-full border border-white/30 px-5 py-2 text-sm font-bold shadow-retool-sm hover:brightness-110 md:px-6 md:py-2.5 md:text-base"
          style={
            gathered
              ? {
                  left: c.left,
                  top: c.top,
                  opacity: 1,
                  transform: 'translate(-50%, -50%) scale(1)',
                  transitionDelay: `${c.delay}s`,
                  backgroundColor: c.bg,
                  color: c.fg,
                }
              : {
                  left: '50%',
                  top: '50%',
                  opacity: 0,
                  transform: 'translate(-50%, -50%) scale(0.3)',
                  pointerEvents: 'none',
                  transitionDelay: '0s',
                }
          }
        >
          {c.label}
        </Link>
      ))}

      {/* Central logo — click toggles the gathering */}
      <button
        ref={logoRef}
        type="button"
        onClick={handleLogoClick}
        aria-label={gathered ? 'Release the letters' : 'Gather the letters'}
        style={{ perspective: '700px' }}
        className="relative z-10 cursor-pointer transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <img
          ref={logoImgRef}
          src={logo}
          alt="CLIMAX World logo"
          className="h-[clamp(8rem,18vw,13rem)] w-[clamp(8rem,18vw,13rem)] rounded-2xl border border-white/25 bg-white object-contain shadow-retool-lg"
        />
      </button>
    </div>
  )
}
