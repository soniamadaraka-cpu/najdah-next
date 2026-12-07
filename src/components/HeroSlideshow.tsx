'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { useT } from '@/i18n/LangProvider'

const INTERVAL = 6500

// Background photo slideshow: each photo slowly zooms in, then cross-fades to the next.
// Place it inside a `relative overflow-hidden` element; it fills that element.
type HeroSlideshowProps = { photos: string[]; className?: string; position?: string; showDots?: boolean }

export default function HeroSlideshow({ photos, className = '', position = 'center', showDots = true }: HeroSlideshowProps) {
  const t = useT()
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  // Visitors can pause the slideshow; it starts paused for people who ask for less motion.
  const [paused, setPaused] = useState(false)
  const stopped = paused || reduce

  useEffect(() => {
    if (photos.length < 2 || stopped) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % photos.length), INTERVAL)
    return () => clearTimeout(id)
  }, [index, photos.length, stopped])

  // warm the browser cache with the next photo so the fade never shows a blank frame
  useEffect(() => {
    if (photos.length < 2) return
    new Image().src = photos[(index + 1) % photos.length]
  }, [index, photos])

  // A single photo is shown still, with no movement
  if (photos.length === 1) {
    return (
      <img
        data-parallax
        src={photos[0]}
        fetchPriority="high"
        decoding="async"
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        style={{ objectPosition: position }}
      />
    )
  }

  return (
    <>
      <div className={`absolute inset-0 ${className}`}>
        <AnimatePresence initial={false}>
          <motion.img
            key={photos[index]}
            src={photos[index]}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: position }}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
            animate={{ opacity: 1, scale: reduce ? 1 : 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: 'easeInOut' },
              scale: { duration: INTERVAL / 1000 + 1.4, ease: 'linear' },
            }}
          />
        </AnimatePresence>
      </div>

      {photos.length > 1 && !reduce && (
        <div className="on-dark absolute end-5 bottom-5 z-10 flex items-center gap-2 sm:end-8 lg:end-12">
          <button
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? t.slideshow.play : t.slideshow.pause}
            className="me-1 flex h-7 w-7 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50"
          >
            {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          </button>
        </div>
      )}
      {showDots && photos.length > 1 && (
        <div className="on-dark absolute end-14 bottom-5 z-10 flex gap-2 sm:end-17 lg:end-21">
          {photos.map((p, i) => (
            <button
              key={p}
              onClick={() => setIndex(i)}
              aria-label={t.slideshow.show(i + 1)}
              aria-current={i === index ? 'true' : undefined}
              className="group py-2"
            >
              <span className="block h-[3px] w-8 overflow-hidden rounded-full bg-white/35 transition-colors group-hover:bg-white/60">
                {i === index && (
                  <motion.span
                    key={`${index}-${stopped}`}
                    className="block h-full bg-amber"
                    initial={{ width: stopped ? '100%' : 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: INTERVAL / 1000, ease: 'linear' }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}
