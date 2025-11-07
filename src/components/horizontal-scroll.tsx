"use client"

import { useEffect, useRef } from 'react'

interface HorizontalScrollProps {
  children: React.ReactNode
  className?: string
}

export function HorizontalScroll({ children, className = "" }: HorizontalScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const velocityRef = useRef(0)
  const lastWheelTimeRef = useRef(0)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const handleWheel = (e: WheelEvent) => {
      // Check if content is actually scrollable horizontally
      const { scrollWidth, clientWidth, scrollLeft } = scrollContainer
      const isScrollable = scrollWidth > clientWidth
      
      if (!isScrollable) {
        return // Don't interfere if content isn't scrollable
      }

      // Check if we're at the boundaries
      const isAtStart = scrollLeft <= 0
      const isAtEnd = scrollLeft >= scrollWidth - clientWidth
      
      // If we're at the start and scrolling left, or at the end and scrolling right,
      // let the event bubble up for normal page scrolling
      if ((isAtStart && e.deltaY < 0) || (isAtEnd && e.deltaY > 0)) {
        return
      }

      // Only prevent default if we're actually going to handle the scroll
      e.preventDefault()
      
      const now = Date.now()
      const timeDelta = now - lastWheelTimeRef.current
      lastWheelTimeRef.current = now
      
      // Calculate velocity based on wheel delta and time
      const wheelDelta = e.deltaY * 0.6
      const newVelocity = timeDelta > 0 ? wheelDelta / timeDelta * 16 : wheelDelta * 0.6
      
      // Accumulate velocity with decay
      velocityRef.current = velocityRef.current * 0.5 + newVelocity * 0.2
      
      // Cancel any existing animation
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      
      // Start smooth scrolling animation
      const animateScroll = () => {
        if (Math.abs(velocityRef.current) > 0.1) {
          const newScrollLeft = scrollContainer.scrollLeft + velocityRef.current
          
          // Clamp the scroll position
          const maxScroll = scrollWidth - clientWidth
          scrollContainer.scrollLeft = Math.max(0, Math.min(newScrollLeft, maxScroll))
          
          velocityRef.current *= 0.9 // Decay velocity
          animationFrameRef.current = requestAnimationFrame(animateScroll)
        } else {
          velocityRef.current = 0
          animationFrameRef.current = null
        }
      }
      
      animationFrameRef.current = requestAnimationFrame(animateScroll)
    }

    scrollContainer.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      scrollContainer.removeEventListener('wheel', handleWheel)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <div 
      ref={scrollRef}
      className={`overflow-x-auto scrollbar-hide ${className}`}
    >
      {children}
    </div>
  )
} 