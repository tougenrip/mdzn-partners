"use client"

import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import * as LucideIcons from 'lucide-react'

interface ProcessStep {
  step: string
  title: string
  description: string
  iconName: string
}

interface ProcessStepsScrollProps {
  steps: ProcessStep[]
  themeColor: string
  showNumbers?: boolean
  className?: string
}

// Wrapper component for icons to handle styling
function IconWrapper({ iconName, className, color }: { 
  iconName: string
  className?: string
  color: string 
}) {
  const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  return <IconComponent className={className} style={{ color }} />
}

export function ProcessStepsScroll({ 
  steps, 
  themeColor, 
  showNumbers = false,
  className = "" 
}: ProcessStepsScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isScrollable, setIsScrollable] = useState(false)
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const velocityRef = useRef(0)
  const lastWheelTimeRef = useRef(0)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    const checkScrollable = () => {
      if (scrollRef.current) {
        const { scrollWidth, clientWidth } = scrollRef.current
        setIsScrollable(scrollWidth > clientWidth)
      }
    }

    checkScrollable()
    window.addEventListener('resize', checkScrollable)
    
    return () => window.removeEventListener('resize', checkScrollable)
  }, [steps])

  // Auto-scroll on hover
  useEffect(() => {
    if (!isHovered || !isScrollable || !scrollRef.current) {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current)
        scrollIntervalRef.current = null
      }
      return
    }

    scrollIntervalRef.current = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
        const maxScroll = scrollWidth - clientWidth
        
        if (scrollLeft >= maxScroll) {
          // Reached the end, stop auto-scrolling
          if (scrollIntervalRef.current) {
            clearInterval(scrollIntervalRef.current)
            scrollIntervalRef.current = null
          }
          return
        }
        
        scrollRef.current.scrollLeft += 2 // Adjust speed as needed
      }
    }, 50) // Adjust interval as needed

    return () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current)
        scrollIntervalRef.current = null
      }
    }
  }, [isHovered, isScrollable])

  // Handle wheel events for manual scrolling
  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer || !isScrollable) return

    const handleWheel = (e: WheelEvent) => {
      // Check if we're at the boundaries
      const { scrollWidth, clientWidth, scrollLeft } = scrollContainer
      const isAtStart = scrollLeft <= 0
      const isAtEnd = scrollLeft >= scrollWidth - clientWidth
      
      // If we're at the start and scrolling left, or at the end and scrolling right,
      // let the event bubble up for normal page scrolling
      if ((isAtStart && e.deltaY < 0) || (isAtEnd && e.deltaY > 0)) {
        return
      }

      // Prevent default to handle horizontal scrolling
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
  }, [isScrollable])

  return (
    <div 
      ref={scrollRef}
      className={`overflow-x-auto scrollbar-hide ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex space-x-12 min-w-max px-8 py-2">
        {steps.map((step, index) => {
          return (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center min-w-[280px]">
                <div 
                  className={`border rounded-3xl p-12 w-64 h-48 flex flex-col items-center justify-center mb-8 transition-all duration-300 hover:scale-105 relative`}
                  style={{ borderColor: themeColor }}
                >
                  <IconWrapper 
                    iconName={step.iconName}
                    className="h-16 w-16 mb-4"
                    color={themeColor}
                  />
                  <div 
                    className="text-lg font-bold text-center leading-tight"
                    style={{ color: themeColor }}
                  >
                    {step.step}
                  </div>
                  {showNumbers && (
                    <div 
                      className="absolute -top-3 -right-3 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold"
                      style={{ 
                        backgroundColor: themeColor,
                        color: themeColor === '#c6c3e1' ? 'black' : 'white'
                      }}
                    >
                      {index + 1}
                    </div>
                  )}
                </div>
                
                <div className="text-center">
                  <h4 className="font-semibold text-white text-lg mb-4">
                    {step.title}
                  </h4>
                  <p className="text-white/70 text-sm max-w-60">
                    {step.description}
                  </p>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className="mx-8">
                  <ArrowRight 
                    className="h-10 w-10" 
                    style={{ color: `${themeColor}60` }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
