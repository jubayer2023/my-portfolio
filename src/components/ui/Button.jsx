"use client"

import { motion } from "framer-motion"
import { forwardRef } from "react"
import { cn } from "../../utils/cn"

const Button = forwardRef(
  (
    { children, variant = "primary", size = "md", className = "", disabled = false, loading = false, ...props },
    ref,
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium rounded-2xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"

    const variants = {
      primary:
        "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-500 dark:via-purple-500 dark:to-pink-500 text-white shadow-lg hover:shadow-2xl hover:shadow-purple-500/30 dark:hover:shadow-purple-400/20 focus:ring-purple-500 before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500",
      secondary:
        "bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 text-gray-900 dark:text-gray-100 shadow-lg hover:shadow-xl hover:bg-white/90 dark:hover:bg-gray-800/90 focus:ring-gray-500 hover:border-gray-300/60 dark:hover:border-gray-600/60",
      outline:
        "border-2 border-gradient-to-r border-indigo-500/50 dark:border-indigo-400/50 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 hover:border-indigo-600 dark:hover:border-indigo-300 focus:ring-indigo-500 backdrop-blur-sm",
      ghost:
        "text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-800/80 hover:text-gray-900 dark:hover:text-gray-100 focus:ring-gray-500 backdrop-blur-sm rounded-2xl",
    }

    const sizes = {
      sm: "px-5 py-2.5 text-sm font-medium",
      md: "px-7 py-3.5 text-base font-semibold",
      lg: "px-9 py-4.5 text-lg font-semibold",
      xl: "px-12 py-6 text-xl font-bold",
    }

    return (
      <motion.button
        ref={ref}
        className={cn(baseClasses, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        whileHover={{ scale: disabled ? 1 : 1.03, y: -2 }}
        whileTap={{ scale: disabled ? 1 : 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-3 h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        {children}
      </motion.button>
    )
  },
)

Button.displayName = "Button"

export default Button
