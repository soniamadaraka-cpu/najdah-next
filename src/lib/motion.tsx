'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, animate, useReducedMotion } from 'motion/react'

type RevealProps = {
  children?: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'h2' | 'section' | 'li' | 'p'
}

// Fades and lifts its children into view the first time they scroll on screen.
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

// Counts a stat like "8,200" or "120K+" up from zero when it becomes visible.
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const match = String(value).match(/^([^\d]*)([\d,]+)(.*)$/)
  const [shown, setShown] = useState(match && !reduce ? `${match[1]}0${match[3]}` : value)

  useEffect(() => {
    if (!inView || !match || reduce) return
    const target = Number(match[2].replace(/,/g, ''))
    const useCommas = match[2].includes(',')
    const controls = animate(0, target, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        const n = Math.round(v)
        setShown(`${match[1]}${useCommas ? n.toLocaleString('en-US') : n}${match[3]}`)
      },
    })
    return () => controls.stop()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {/* screen readers get the final number, not every step of the count */}
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
