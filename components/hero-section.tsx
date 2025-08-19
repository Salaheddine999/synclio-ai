"use client"

import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Header } from "./header"
import Link from "next/link"
import { motion } from "framer-motion"

function AnimatedSquares() {
  const [activeSquares, setActiveSquares] = useState<Set<string>>(new Set())
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const interval = setInterval(
      () => {
        const newActiveSquares = new Set<string>()
        const numSquares = isMobile ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 5) + 2 // 1-3 on mobile, 2-6 on desktop

        for (let i = 0; i < numSquares; i++) {
          const col = Math.floor(Math.random() * 35)
          const row = Math.floor(Math.random() * 22)
          newActiveSquares.add(`${col}-${row}`)
        }

        setActiveSquares(newActiveSquares)
      },
      isMobile ? 2000 : 1500,
    ) // Slower interval on mobile

    return () => clearInterval(interval)
  }, [isMobile])

  const rows = [
    9.2, 45.2, 81.2, 117.2, 153.2, 189.2, 225.2, 261.2, 297.2, 333.2, 369.2, 405.2, 441.2, 477.2, 513.2, 549.2, 585.2,
    621.2, 657.2, 693.2, 729.2, 765.2,
  ]

  return (
    <>
      {[...Array(35)].map((_, col) =>
        rows.map((y, row) => {
          const key = `${col}-${row}`
          const isActive = activeSquares.has(key)
          const randomDelay = Math.random() * 0.3

          return (
            <motion.rect
              key={key}
              x={-20.0891 + col * 36}
              y={y}
              width="35.6"
              height="35.6"
              fill="hsl(var(--primary))"
              fillOpacity={0}
              animate={{
                fillOpacity: isActive ? [0, 0.4, 0.2, 0] : 0,
                scale: isActive ? [1, isMobile ? 1.02 : 1.05, 1.01, 1] : 1, // Reduced scale animation on mobile
              }}
              transition={{
                duration: isMobile ? 2 : 2.5, // Faster transitions on mobile
                delay: randomDelay,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              filter={isActive && !isMobile ? "drop-shadow(0 0 8px hsl(var(--primary)))" : "none"} // Disabled heavy filters on mobile
              style={{
                filter: isActive && !isMobile ? "blur(0.5px) drop-shadow(0 0 12px hsl(var(--primary)))" : "none", // Disabled blur effects on mobile
              }}
            />
          )
        }),
      )}
    </>
  )
}

export function HeroSection() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <section
      className="flex flex-col items-center text-center relative mx-auto rounded-2xl overflow-hidden my-6 py-0 px-4
         w-full h-[400px] md:w-[1220px] md:h-[600px] lg:h-[810px] md:px-0"
    >
      {/* SVG Background */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.svg
          width="100%"
          height="100%"
          viewBox="0 0 1220 810"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          animate={
            !isMobile
              ? {
                  // Disabled floating animation on mobile for better performance
                  y: [0, -5, 0],
                  scale: [1, 1.002, 1],
                }
              : {}
          }
          transition={
            !isMobile
              ? {
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }
              : {}
          }
        >
          {/* Grid Rectangles */}
          {[...Array(35)].map((_, i) => (
            <React.Fragment key={`row1-${i}`}>
              <rect
                x={-20.0891 + i * 36}
                y="9.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="45.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="81.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="117.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="153.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="189.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="225.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="261.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="297.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="333.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="369.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="405.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="441.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="477.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="513.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="549.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="585.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="621.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="657.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="693.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="729.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
              <rect
                x={-20.0891 + i * 36}
                y="765.2"
                width="35.6"
                height="35.6"
                stroke="hsl(var(--foreground))"
                strokeOpacity="0.11"
                strokeWidth="0.4"
                strokeDasharray="2 2"
              />
            </React.Fragment>
          ))}

          <AnimatedSquares />

          {/* Specific Rectangles with fill */}
          <rect x="699.711" y="81" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.08" />
          <rect x="195.711" y="153" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.09" />
          <rect x="1023.71" y="153" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.09" />
          <rect x="123.711" y="225" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.09" />
          <rect x="1095.71" y="225" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.09" />
          <rect x="951.711" y="297" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.09" />
          <rect x="231.711" y="333" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.07" />
          <rect x="303.711" y="405" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.07" />
          <rect x="87.7109" y="405" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.09" />
          <rect x="519.711" y="405" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.08" />
          <rect x="771.711" y="405" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.09" />
          <rect x="591.711" y="477" width="36" height="36" fill="hsl(var(--foreground))" fillOpacity="0.07" />
        </motion.svg>
      </motion.div>

      {/* Header positioned at top of hero container */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <Header />
      </div>

      {/* Hero Content */}
      <motion.div
        className="relative z-10 space-y-4 md:space-y-5 lg:space-y-6 mb-6 md:mb-7 lg:mb-9 max-w-md md:max-w-[500px] lg:max-w-[588px] mt-16 md:mt-[120px] lg:mt-[160px] px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.h1
          className="text-foreground text-3xl md:text-4xl lg:text-6xl font-semibold leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        >
          Transform Your Business with AI Automation
        </motion.h1>
        <motion.p
          className="text-muted-foreground text-base md:text-base lg:text-lg font-medium leading-relaxed max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
        >
          Streamline operations, automate workflows, and boost productivity with intelligent AI solutions tailored for
          modern businesses.
        </motion.p>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Link href="https://vercel.com/home" target="_blank" rel="noopener noreferrer">
          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(120, 252, 214, 0.15)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Button className="relative z-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-3 rounded-full font-medium text-base shadow-lg ring-1 ring-white/10">
              Signup for free
            </Button>
          </motion.div>
        </Link>
      </motion.div>
    </section>
  )
}
