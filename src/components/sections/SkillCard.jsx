"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const SkillCard = ({ name, icon: Icon, level, color }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-card hover-lift group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent dark:from-white/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative z-10 flex flex-col items-center space-y-4 p-6">
        {/* Icon */}
        <motion.div
          animate={{
            rotate: isHovered ? 360 : 0,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 group-hover:from-primary/20 group-hover:to-secondary/20 dark:group-hover:from-primary/30 dark:group-hover:to-secondary/30 transition-all duration-300"
        >
          <Icon className="w-8 h-8 transition-all duration-300" style={{ color: isHovered ? color : "currentColor" }} />
        </motion.div>

        {/* Skill Name */}
        <h3 className="font-semibold text-foreground text-sm text-center">{name}</h3>

        {/* Progress Bar */}
        <div className="w-full">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-muted-foreground">Proficiency</span>
            <span className="text-xs font-medium text-foreground">{level}%</span>
          </div>
          <div className="w-full bg-muted/30 dark:bg-muted/20 rounded-full h-2.5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: isHovered ? `${level}%` : "0%",
              }}
              whileInView={{ width: `${level}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{
                background: isHovered
                  ? `linear-gradient(90deg, ${color}, ${color}aa)`
                  : `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))`,
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default SkillCard
