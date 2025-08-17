"use client"
import { motion } from "framer-motion"
import { HiSun, HiMoon } from "react-icons/hi"
import { useTheme } from "../../context/ThemeContext"

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="relative p-2 rounded-lg bg-accent hover:bg-accent/80 transition-all duration-300 overflow-hidden"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <motion.div
        initial={false}
        animate={{
          rotate: theme === "dark" ? 180 : 0,
          scale: theme === "dark" ? 1.1 : 1,
        }}
        transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
        className="relative z-10"
      >
        {theme === "dark" ? (
          <HiSun className="w-5 h-5 text-yellow-400 drop-shadow-sm" />
        ) : (
          <HiMoon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        )}
      </motion.div>

      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        animate={{
          background:
            theme === "dark"
              ? "radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(71, 85, 105, 0.1) 0%, transparent 70%)",
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  )
}

export default ThemeToggle
