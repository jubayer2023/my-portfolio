"use client"

import { motion } from "framer-motion"

export const Heading = ({ level = 1, children, className = "", gradient = false, animate = true, ...props }) => {
  const Tag = `h${level}`
  const baseClasses = "font-serif font-bold tracking-tight"

  const sizes = {
    1: "text-4xl md:text-6xl lg:text-7xl",
    2: "text-3xl md:text-4xl lg:text-5xl",
    3: "text-2xl md:text-3xl lg:text-4xl",
    4: "text-xl md:text-2xl lg:text-3xl",
    5: "text-lg md:text-xl lg:text-2xl",
    6: "text-base md:text-lg lg:text-xl",
  }

  const gradientClasses = gradient
    ? "bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent"
    : ""

  const Component = animate ? motion[Tag] : Tag
  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, ease: "easeOut" },
      }
    : {}

  return (
    <Component
      className={`${baseClasses} ${sizes[level]} ${gradientClasses} ${className}`}
      {...animationProps}
      {...props}
    >
      {children}
    </Component>
  )
}

export const Text = ({ size = "base", children, className = "", muted = false, animate = true, ...props }) => {
  const baseClasses = "font-sans"

  const sizes = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
  }

  const mutedClasses = muted ? "text-muted-foreground" : "text-foreground"

  const Component = animate ? motion.p : "p"
  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, ease: "easeOut" },
      }
    : {}

  return (
    <Component className={`${baseClasses} ${sizes[size]} ${mutedClasses} ${className}`} {...animationProps} {...props}>
      {children}
    </Component>
  )
}
