"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type Props = {
  children: ReactNode
  className?: string
  /** Start rendering this far before the box scrolls into view. */
  rootMargin?: string
  /** Never render on phones/tablets (below the md breakpoint). */
  desktopOnly?: boolean
  /** Never render when the visitor prefers reduced motion (use for decorative effects). */
  skipIfReducedMotion?: boolean
}

/**
 * Renders its children only once the box is near the viewport. Combined with `next/dynamic`
 * this keeps heavy libraries (WebGL, canvas) out of the first page load.
 */
export function LazyOnView({
  children,
  className,
  rootMargin = "300px",
  desktopOnly = false,
  skipIfReducedMotion = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (desktopOnly && !window.matchMedia("(min-width: 768px)").matches) return
    if (skipIfReducedMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin, desktopOnly, skipIfReducedMotion])

  return (
    <div ref={ref} className={className}>
      {visible ? children : null}
    </div>
  )
}

export default LazyOnView
