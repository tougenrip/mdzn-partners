"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";

import { cn } from "@/lib/utils";

interface VelocityScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultVelocity?: number;
  className?: string;
  numRows?: number;
}

interface ParallaxProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  baseVelocity: number;
  length?: number;
}

export const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export function ParallaxText({
  children,
  baseVelocity = 100,
  length = 1,
  ...props
}: ParallaxProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const [repetitions, setRepetitions] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const resizeTimeoutRef = useRef<NodeJS.Timeout>(null);

  // Memoize the calculateRepetitions function to prevent unnecessary re-renders
  const calculateRepetitions = useCallback(() => {
    if (containerRef.current && textRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const textWidth = textRef.current.offsetWidth;
      const newRepetitions = Math.ceil(containerWidth / textWidth) + 2;
      setRepetitions(prev => {
        // Only update if the value actually changed
        return prev !== newRepetitions ? newRepetitions : prev;
      });
    }
  }, []);

  // Throttled resize handler
  const handleResize = useCallback(() => {
    if (resizeTimeoutRef.current) {
      clearTimeout(resizeTimeoutRef.current);
    }
    resizeTimeoutRef.current = setTimeout(calculateRepetitions, 100);
  }, [calculateRepetitions]);

  useEffect(() => {
    calculateRepetitions();
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [calculateRepetitions, handleResize]);

  const x = useTransform(baseX, (v) => `${wrap(-100 / repetitions, 0, v)}%`);

  const directionFactor = useRef<number>(1);
  const lastTime = useRef<number>(0);
  
  useAnimationFrame((t, delta) => {
    // Throttle animation frame updates to reduce CPU usage
    if (t - lastTime.current < 16) { // ~60fps
      return;
    }
    lastTime.current = t;

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    const currentVelocityFactor = velocityFactor.get();
    if (currentVelocityFactor < 0) {
      directionFactor.current = -1;
    } else if (currentVelocityFactor > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * currentVelocityFactor;

    baseX.set(baseX.get() + moveBy);
  });

  // Memoize the repeated content to prevent unnecessary re-renders
  const repeatedContent = useMemo(() => {
    return Array.from({ length: length }).map((_, i) => (
      <span key={i} className="flex flex-row" ref={i === 0 ? textRef : null}>
        {children}{" "}
      </span>
    ));
  }, [children, length]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden whitespace-nowrap"
      {...props}
    >
      <motion.div className="flex flex-row" style={{ x }}>
        {repeatedContent}
      </motion.div>
    </div>
  );
}

export function VelocityScroll({
  defaultVelocity = 5,
  numRows = 2,
  children,
  className,
  ...props
}: VelocityScrollProps) {
  // Memoize the rows array to prevent unnecessary re-renders
  const rows = useMemo(() => {
    return Array.from({ length: numRows }).map((_, i) => (
      <ParallaxText
        key={i}
        className="flex-shrink-0 flex flex-row"
        baseVelocity={defaultVelocity * (i % 2 === 0 ? 1 : -1)}
        length={1}
      >
        {children}
      </ParallaxText>
    ));
  }, [numRows, defaultVelocity, children]);

  return (
    <div
      className={cn(
        "relative w-full text-4xl font-bold tracking-[-0.02em] md:text-7xl md:leading-[5rem]",
        className,
      )}
      {...props}
    >
      {rows}
    </div>
  );
}
