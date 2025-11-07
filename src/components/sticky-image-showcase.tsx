"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

interface ShowcaseItem {
  id: string
  title: string
  description: string
  image: string
  alt: string
  features: string[]
}

interface StickyImageShowcaseProps {
  items: ShowcaseItem[]
  className?: string
  themeColor?: string
}



export function StickyImageShowcase({ items, className, themeColor = "#f15922" }: StickyImageShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isIntersecting, setIsIntersecting] = useState(false)
  const updateActiveIndex = useCallback(() => {
    if (!containerRef.current || isMobile) return

    const container = containerRef.current
    const rect = container.getBoundingClientRect()
    const windowHeight = window.innerHeight
    
    // Calculate progress through the container
    const containerHeight = rect.height
    const containerTop = rect.top
    const scrollProgress = Math.max(0, Math.min(1, -containerTop / (containerHeight - windowHeight)))
    
    // Calculate which item should be active
    const newIndex = Math.floor(scrollProgress * items.length)
    const clampedIndex = Math.min(Math.max(0, newIndex), items.length - 1)
    
    if (clampedIndex !== activeIndex) {
      setActiveIndex(clampedIndex)
    }
  }, [items.length, activeIndex, isMobile])

  // Handle responsive breakpoints
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      setIsMobile(width < 768)
      setIsTablet(width >= 768 && width < 1024)
    }

    handleResize() // Initial check
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  //preload images
  useEffect(() => {
    items.forEach((item) => {
      const img = new window.Image()
      img.src = item.image
      img.onload = () => {
        console.log(`Preloaded image: ${item.image}`)
      }
    })
  }, [items])

  useEffect(() => {
    // Only add scroll listener for desktop
    if (isMobile) return

    const handleScroll = () => {
      requestAnimationFrame(updateActiveIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [updateActiveIndex, isMobile])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Mobile intersection observer for automatic slideshow
  useEffect(() => {
    if (!isMobile) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setActiveIndex(index)
          }
        })
      },
      { threshold: 0.5 }
    )

    const sections = containerRef.current?.querySelectorAll('[data-index]')
    sections?.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [isMobile])

  return (
    <div 
      ref={containerRef}
      className={cn(
        "flex relative bg-black",
        isMobile ? "flex-col" : "flex-row",
        className
      )}
    >
      {/* Sticky Image Container - Hidden on mobile */}
      {!isMobile && (
        <div className="sticky top-0 left-0 w-1/2 h-screen flex items-center justify-center overflow-hidden">
          <div className="relative w-full max-w-2xl h-full flex items-center justify-center p-4 md:p-8">
            <AnimatePresence mode="wait">
              {items.map((item, index) => (
                index === activeIndex && (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ 
                      duration: 0.2,
                      ease: [0.4, 0.0, 0.2, 1]
                    }}
                    className="relative w-full max-w-lg lg:max-w-2xl h-auto"
                  >
                    {/* Main Image */}
                    <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-contain"
                        priority
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      />
                      
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      
                      {/* Badge */}
                      {/* <div className="absolute top-3 right-3 md:top-4 md:right-4 text-white px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-semibold" style={{ backgroundColor: themeColor }}>
                        {index + 1} / {items.length}
                      </div> */}
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-8 h-8 md:w-12 md:h-12 border-2 border-[#f15922]/30 rounded-full animate-pulse" />
                    <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-6 h-6 md:w-8 md:h-8 border-2 border-[#f15922]/20 rounded-full animate-pulse delay-1000" />
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Scrollable Content */}
      <div className={cn("relative z-10", !isMobile && "w-1/2")}>
        {items.map((item, index) => (
          <section
            key={item.id}
            data-index={index}
            className={cn(
              "flex items-center px-4 sm:px-6 lg:px-8",
              isMobile 
                ? "min-h-screen justify-center" 
                : "min-h-screen justify-start"
            )}
          >
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : 100, y: isMobile ? 20 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ 
                duration: 0.8,
                ease: [0.4, 0.0, 0.2, 1]
              }}
              viewport={{ once: true, margin: "-50px" }}
              className={cn(
                "w-full space-y-6 md:space-y-8",
                isMobile 
                  ? "max-w-lg mx-auto py-8" 
                  : "max-w-2xl"
              )}
            >
              {/* Mobile Image - shown above content on mobile */}
              {isMobile && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="relative mb-8"
                >
                  <div className="relative h-[280px] w-full rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 90vw, 50vw"
                    />
                    
                    {/* Mobile Badge */}
                    <div className="absolute top-3 right-3 text-white px-2 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: themeColor }}>
                      {index + 1} / {items.length}
                    </div>
                  </div>
                </motion.div>
              )}
              {/* Section indicator */}
              <div className="flex items-center space-x-3 md:space-x-4">
                <div className={cn(
                  "w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300",
                  index === activeIndex 
                    ? "scale-125" 
                    : "bg-white/30"
                )} style={index === activeIndex ? { backgroundColor: themeColor } : {}} />
                <span className="font-semibold text-xs md:text-sm uppercase tracking-wider" style={{ color: themeColor }}>
                  {item.id}
                </span>
              </div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className={cn(
                  "font-bold text-white leading-tight",
                  isMobile 
                    ? "text-2xl sm:text-3xl" 
                    : "text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
                )}
              >
                {item.title}
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className={cn(
                  "text-white/80 leading-relaxed",
                  isMobile 
                    ? "text-base sm:text-lg" 
                    : "text-lg md:text-xl"
                )}
              >
                {item.description}
              </motion.p>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="space-y-3 md:space-y-4"
              >
                {item.features.map((feature, featureIndex) => (
                  <motion.div
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.5 + featureIndex * 0.1 
                    }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-2 md:space-x-3"
                  >
                    <div className={cn(
                      "rounded-full flex-shrink-0",
                      isMobile ? "w-1.5 h-1.5 mt-2.5" : "w-2 h-2 mt-3"
                    )} style={{ backgroundColor: themeColor }} />
                    <p className={cn(
                      "text-white/90 leading-relaxed",
                      isMobile ? "text-sm sm:text-base" : "text-base md:text-lg"
                    )}>
                      {feature}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Progress bar */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className={cn("pt-6 md:pt-8", isMobile && "pb-8")}
              >
                <div className="w-full bg-white/10 rounded-full h-1">
                  <motion.div
                    className="h-1 rounded-full"
                    style={{ backgroundColor: themeColor }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${((index + 1) / items.length) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </section>
        ))}
      </div>
    </div>
  )
} 