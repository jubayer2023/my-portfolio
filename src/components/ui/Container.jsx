"use client"

import { motion } from "framer-motion"

const Container = ({ children, size = "default", className = "", animate = true, ...props }) => {
  const sizes = {
    sm: "max-w-4xl",
    default: "max-w-6xl",
    lg: "max-w-7xl",
    full: "max-w-full",
  }

  const baseClasses = `mx-auto px-4 sm:px-6 lg:px-8 ${sizes[size]}`

  const Component = animate ? motion.div : "div"
  const animationProps = animate
    ? {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: "easeOut" },
      }
    : {}

  return (
    <Component className={`${baseClasses} ${className}`} {...animationProps} {...props}>
      {children}
    </Component>
  )
}

export default Container
