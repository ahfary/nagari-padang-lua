'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade'

type RevealProps = {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
  duration?: number
  immediate?: boolean
  className?: string
}

const hiddenTransforms: Record<RevealVariant, string> = {
  up: 'translate-y-7 opacity-0',
  down: '-translate-y-6 opacity-0',
  left: 'translate-x-7 opacity-0',
  right: '-translate-x-7 opacity-0',
  scale: 'scale-[0.96] translate-y-3 opacity-0',
  fade: 'opacity-0',
}

/**
 * Hardware-accelerated entrance and scroll-reveal animation wrapper.
 * Supports staggered delays, immediate above-the-fold reveals, and respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 650,
  immediate = false,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(raf)
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(raf)
    }

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-[opacity,transform] ${
        visible
          ? 'opacity-100'
          : `will-change-[opacity,transform] ${hiddenTransforms[variant]}`
      } ${className}`}
    >
      {children}
    </div>
  )
}
