'use client'

import {
  Children,
  useCallback,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type StackedCardCarouselProps = {
  children: ReactNode
  /** Grid classes applied on md+ screens where all cards display side-by-side */
  desktopGridClassName?: string
  /** Optional class on the outer container */
  className?: string
  /** Use dark-surface styling for controls (e.g. inside dark obsidian cards) */
  dark?: boolean
  /** Accessible label for the stacked deck */
  ariaLabel?: string
}

/**
 * Interactive 3D Stacked Card Carousel on mobile (< md), transitioning cleanly
 * into a multi-column grid on tablet/desktop (>= md).
 *
 * Uses CSS Grid cell overlap ([grid-area:1/1]) so the deck sizes naturally to
 * its tallest card with zero hardcoded heights or clipped overlays, while
 * supporting smooth horizontal touch/pointer swipe, peeking-card tap, and
 * arrow/dot controls without blocking inner card taps (overlays/links).
 */
export function StackedCardCarousel({
  children,
  desktopGridClassName = 'md:grid-cols-2 md:gap-5 lg:grid-cols-4',
  className = '',
  dark = false,
  ariaLabel = 'Tumpukan kartu interaktif',
}: StackedCardCarouselProps) {
  const items = Children.toArray(children)
  const count = items.length

  const [active, setActive] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)

  const pointerIdRef = useRef<number | null>(null)
  const startXRef = useRef(0)
  const startYRef = useRef(0)
  const lockedAxisRef = useRef<'x' | 'y' | null>(null)
  const suppressClickRef = useRef(false)

  const safeActive = count > 0 ? ((active % count) + count) % count : 0

  const goNext = useCallback(() => {
    if (count <= 1) return
    setActive((prev) => (prev + 1) % count)
  }, [count])

  const goPrev = useCallback(() => {
    if (count <= 1) return
    setActive((prev) => (prev - 1 + count) % count)
  }, [count])

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (count <= 1 || e.button !== 0) return
    // Don't start swipe from interactive buttons/links inside a pinned overlay
    const target = e.target as HTMLElement | null
    if (target?.closest('button[data-carousel-ignore], input, select, textarea')) {
      return
    }
    pointerIdRef.current = e.pointerId
    startXRef.current = e.clientX
    startYRef.current = e.clientY
    lockedAxisRef.current = null
    setDragX(0)
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return
    const dx = e.clientX - startXRef.current
    const dy = e.clientY - startYRef.current

    if (!lockedAxisRef.current) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        lockedAxisRef.current = 'x'
        setDragging(true)
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          // Ignore capture errors on synthetic events
        }
      } else if (Math.abs(dy) > 10) {
        lockedAxisRef.current = 'y'
        return
      }
    }

    if (lockedAxisRef.current === 'x') {
      // Dampen extremes softly
      const clamped = Math.max(-180, Math.min(180, dx))
      setDragX(clamped)
    }
  }

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return
    const wasHorizontal = lockedAxisRef.current === 'x'
    const finalDx = dragX

    pointerIdRef.current = null
    lockedAxisRef.current = null
    setDragging(false)
    setDragX(0)

    if (wasHorizontal) {
      if (Math.abs(finalDx) >= 44) {
        if (finalDx < 0) goNext()
        else goPrev()
      }
      // Prevent accidental tap on inner overlay/link right after a horizontal swipe
      suppressClickRef.current = true
      window.setTimeout(() => {
        suppressClickRef.current = false
      }, 240)
    }
  }

  if (count === 0) return null

  return (
    <div className={`min-w-0 ${className}`}>
      {/* Desktop / Tablet Multi-Column Grid */}
      <div className={`hidden md:grid ${desktopGridClassName}`}>
        {items.map((child, idx) => (
          <div key={idx} className="min-w-0">
            {child}
          </div>
        ))}
      </div>

      {/* Mobile Interactive 3D Stacked Card Carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        className="overflow-x-clip md:hidden"
      >
        <div
          className="relative mx-auto grid w-full max-w-[348px] grid-cols-1 px-2 pb-8 pt-1 select-none"
          style={{ touchAction: 'pan-y' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={(e) => {
            if (suppressClickRef.current) {
              e.preventDefault()
              e.stopPropagation()
            }
          }}
        >
          {items.map((child, idx) => {
            const offset = (idx - safeActive + count) % count
            const isFront = offset === 0
            const isSecond = offset === 1
            const isThird = offset === 2

            let transform = 'translate3d(0, 32px, 0) scale(0.86)'
            let opacity = 0
            let zIndex = 0

            if (isFront) {
              const rot = dragX * 0.045
              transform = `translate3d(${dragX}px, 0px, 0) rotate(${rot}deg) scale(1)`
              opacity = 1
              zIndex = 30
            } else if (isSecond) {
              const pull = Math.min(1, Math.abs(dragX) / 140)
              const y = 14 - pull * 8
              const scale = 0.945 + pull * 0.035
              const rot = 1.6 - pull * 1.1
              transform = `translate3d(${6 - pull * 4}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`
              opacity = 0.92
              zIndex = 20
            } else if (isThird) {
              const pull = Math.min(1, Math.abs(dragX) / 140)
              const y = 26 - pull * 8
              const scale = 0.89 + pull * 0.035
              const rot = -1.6 + pull * 0.9
              transform = `translate3d(${-6 + pull * 4}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`
              opacity = 0.72
              zIndex = 10
            }

            return (
              <div
                key={idx}
                aria-hidden={!isFront}
                onClick={isSecond ? () => goNext() : undefined}
                className={`col-start-1 row-start-1 min-w-0 will-change-transform ${
                  dragging && isFront
                    ? 'transition-none'
                    : 'transition-all duration-300 ease-out'
                } ${
                  isFront
                    ? 'pointer-events-auto'
                    : isSecond
                      ? 'cursor-pointer pointer-events-auto'
                      : 'pointer-events-none'
                }`}
                style={{
                  transform,
                  opacity,
                  zIndex,
                  filter: isFront
                    ? 'none'
                    : isSecond
                      ? 'brightness(0.96)'
                      : 'brightness(0.9)',
                }}
              >
                {/* Keep back cards visually stacked without triggering inner taps */}
                <div className={isFront ? 'h-full' : 'pointer-events-none h-full'}>
                  {child}
                </div>
              </div>
            )
          })}
        </div>

        {/* Marawa Stacked Deck Controls (Centered & Clear of Edge Floating Buttons) */}
        {count > 1 && (
          <div className="mx-auto mt-1.5 flex items-center justify-center gap-4 px-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Kartu sebelumnya"
              className={`grid size-9 shrink-0 place-items-center rounded-full border shadow-sm transition active:scale-95 ${
                dark
                  ? 'border-white/20 bg-white/10 text-amber-300 hover:bg-white/20'
                  : 'border-stone-300 bg-white text-stone-950 hover:bg-emerald-950 hover:text-amber-300'
              }`}
            >
              <ChevronLeft size={17} />
            </button>

            <div className="flex min-w-[126px] flex-col items-center gap-1.5">
              <div className="flex items-center gap-1.5">
                {items.map((_, idx) => {
                  const isCurrent = idx === safeActive
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`Tampilkan kartu ${idx + 1}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? dark
                            ? 'w-7 bg-amber-400'
                            : 'w-7 bg-emerald-800'
                          : dark
                            ? 'w-2 bg-white/25 hover:bg-white/50'
                            : 'w-2 bg-stone-300 hover:bg-stone-500'
                      }`}
                    />
                  )
                })}
              </div>
              <p
                className={`whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                  dark ? 'text-stone-300' : 'text-stone-500'
                }`}
              >
                {String(safeActive + 1).padStart(2, '0')} /{' '}
                {String(count).padStart(2, '0')} · Geser
              </p>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Kartu berikutnya"
              className={`grid size-9 shrink-0 place-items-center rounded-full border shadow-sm transition active:scale-95 ${
                dark
                  ? 'border-amber-400/50 bg-amber-400 text-stone-950 hover:bg-amber-300'
                  : 'border-emerald-950 bg-emerald-950 text-amber-300 hover:bg-emerald-800 hover:text-white'
              }`}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
