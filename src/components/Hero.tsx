import { ArrowRight, Camera, ChevronLeft, Gem, Heart, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import config from '../config/photographer'
import { useEnquiry } from '../context/EnquiryContext'
import type { PhotoKey } from '../data/images'
import { useReducedMotion } from '../hooks/useMediaQuery'
import Img from './Img'

type TransitionMode = 'crossfade' | 'curtain' | 'iris'

const transitionModes: { id: TransitionMode; label: string }[] = [
  { id: 'crossfade', label: 'Soft Dissolve' },
  { id: 'curtain', label: 'Silk Curtain' },
  { id: 'iris', label: 'Iris Bloom' },
]

const slides: { photo: PhotoKey; position: string; tradition: string; location: string }[] = [
  { photo: 'gen-palace-shadow', position: 'object-[42%_35%] lg:object-[center_35%]', tradition: 'Royal Heritage', location: 'Jaipur' },
  { photo: 'gen-goa-sunset', position: 'object-[50%_40%] lg:object-[center_42%]', tradition: 'Goa Sunset', location: 'Arabian Sea' },
  { photo: 'gen-goa-pool', position: 'object-[50%_45%] lg:object-[center_45%]', tradition: 'Twilight Poolside', location: 'Goa' },
  { photo: 'gen-candlelit-hands', position: 'object-[50%_50%] lg:object-center', tradition: 'Intimate Details', location: 'Udaipur' },
]

const values = [
  { icon: Camera, label: 'Authentic Moments' },
  { icon: Heart, label: 'Timeless Memories' },
  { icon: Gem, label: 'Cinematic Storytelling' },
]

const SLIDE_MS = 7000

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState(0)
  const [paused, setPaused] = useState(false)
  const [modeIndex, setModeIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const { openEnquiry } = useEnquiry()

  const go = useCallback(
    (i: number) => {
      setCurrent((c) => {
        setPrev(c)
        return (i + slides.length) % slides.length
      })
    },
    [],
  )

  useEffect(() => {
    if (paused || reduceMotion) return
    const t = window.setTimeout(() => go(current + 1), SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [current, paused, reduceMotion, go])

  const activeSlide = slides[current]
  const activeMode = transitionModes[modeIndex]

  const cycleTransition = () => {
    setModeIndex((m) => (m + 1) % transitionModes.length)
    go(current + 1)
  }

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured wedding photographs"
      className="relative min-h-[100svh] overflow-hidden bg-night text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Full-bleed edge-to-edge slides */}
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={s.photo}
            data-transition={activeMode.id}
            className={`hero-slide absolute inset-0 overflow-hidden ${i === current ? 'is-active' : i === prev ? 'is-prev' : ''}`}
            aria-hidden={i !== current}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <Img photo={s.photo} sizes="100vw" priority={i === 0} className={s.position} />
          </div>
        ))}
        {/* Cinematic vignettes that preserve the full vibrancy of the photograph */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-night via-night/35 to-black/40" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[60%] bg-gradient-to-r from-night/80 via-night/30 to-transparent lg:block" />

        {/* Floating Tradition Pill */}
        <div
          key={activeSlide.photo}
          className="animate-rise-in pointer-events-none absolute top-24 right-5 z-20 hidden items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 backdrop-blur-md lg:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="text-[11px] font-medium tracking-[0.2em] text-white/95 uppercase">
            {activeSlide.tradition} <span className="mx-1 text-gold">•</span> {activeSlide.location}
          </span>
        </div>
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pt-28 pb-8 sm:px-8 lg:px-12 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-[640px]">
            <p className="eyebrow animate-rise-in text-gold">{config.heroLabel}</p>
            <h1 className="display animate-rise-in mt-3 text-[clamp(2.9rem,6.2vw,5.6rem)] tracking-[-0.01em] uppercase [animation-delay:120ms]">
              {config.tagline.map((line, idx) => (
                <span key={line} className={`block ${idx === 1 ? 'font-serif italic text-gold lowercase' : ''}`}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="animate-rise-in mt-4 max-w-[440px] text-[15px] leading-relaxed text-white/85 [animation-delay:240ms] lg:text-base">
              Editorial couple portraits and unforgettable wedding stories — crafted with warmth, intimacy, and cinematic allure.
            </p>
            <div className="animate-rise-in mt-7 flex flex-wrap gap-3.5 [animation-delay:360ms]">
              <Link to="/#portfolio" className="btn btn-gold min-w-[165px]">
                Explore Gallery
              </Link>
              <button type="button" onClick={() => openEnquiry()} className="btn btn-outline-light min-w-[165px]">
                Book a Session
              </button>
            </div>
          </div>

          {/* Interactive Slide Thumbnails + Controls */}
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="hidden gap-2.5 sm:flex">
              {slides.map((s, i) => (
                <button
                  key={s.photo}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Preview ${s.tradition}`}
                  className={`group relative h-16 w-24 overflow-hidden rounded-lg border transition-all duration-300 ${
                    i === current ? 'scale-105 border-gold shadow-[0_0_20px_rgba(214,178,110,0.45)]' : 'border-white/25 opacity-60 hover:opacity-100'
                  }`}
                >
                  <Img photo={s.photo} sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-white/85">
              <button
                type="button"
                onClick={cycleTransition}
                title="Switch image transition style"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3.5 py-1.5 text-[11px] tracking-[0.14em] text-white/90 uppercase backdrop-blur-md transition hover:border-gold hover:text-gold"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.4} />
                {activeMode.label}
              </button>

              <button type="button" onClick={() => go(current - 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/30 backdrop-blur-md transition hover:border-gold hover:text-white" aria-label="Previous slide">
                <ChevronLeft className="h-5 w-5" strokeWidth={1.3} />
              </button>
              <div className="flex items-center gap-1">
                {slides.map((s, i) => (
                  <button
                    key={s.photo}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}: ${s.tradition}`}
                    aria-current={i === current ? 'true' : undefined}
                    className="group flex h-10 items-center gap-2 px-1"
                  >
                    <span className={`relative block h-[2px] overflow-hidden bg-white/25 transition-all duration-500 ${i === current ? 'w-10' : 'w-0'}`}>
                      {i === current && !paused && !reduceMotion && <span key={`${current}-${modeIndex}`} className="hero-progress absolute inset-0 bg-gold" />}
                      {i === current && (paused || reduceMotion) && <span className="absolute inset-0 bg-gold" />}
                    </span>
                    <span className={`text-[12px] tracking-[0.14em] transition-colors ${i === current ? 'text-white' : 'text-white/45 group-hover:text-white/80'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => go(current + 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/30 backdrop-blur-md transition hover:border-gold hover:text-white" aria-label="Next slide">
                <ArrowRight className="h-5 w-5" strokeWidth={1.3} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom value bar */}
        <ul className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 lg:flex lg:gap-12">
          {values.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-[12px] text-white/85 lg:text-[13px]">
              <Icon className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
