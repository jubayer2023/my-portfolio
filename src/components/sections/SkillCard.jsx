"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const SkillCard = ({
  name,
  icon: Icon,
  level,
  color,
  index,
  activeIndex,
  setActiveIndex,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Entry animation for initial appearance
  const entryVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
        delay: index * 0.08,
      },
    },
  };

  const isActive = activeIndex === index;
  const isPreviousActive = activeIndex !== null && activeIndex !== index;

  return (
    <motion.div
      variants={entryVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.05, y: -6 }}
      whileTap={{ scale: 0.97 }}
      onHoverStart={() => {
        setIsHovered(true);
        setActiveIndex(index);
      }}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-card hover-lift group relative overflow-hidden transition-all duration-500"
    >
      {/* subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent dark:from-white/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 flex flex-col items-center space-y-4 p-6">
        {/* Icon rotation */}
        <motion.div
          animate={{
            rotate: isActive && isHovered ? 360 : isPreviousActive ? -360 : 0,
            scale: isHovered ? 1.12 : 1,
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 transition-all duration-500"
          style={{
            boxShadow: isHovered
              ? `0 0 22px ${color}55, inset 0 0 10px ${color}33`
              : "none",
          }}
        >
          <Icon
            className="w-8 h-8 transition-all duration-700"
            style={{
              color: isHovered ? color : "currentColor",
              filter: isHovered ? `drop-shadow(0 0 6px ${color}aa)` : "none",
            }}
          />
        </motion.div>

        {/* Skill Name */}
        <h3 className="font-semibold text-foreground text-sm text-center">
          {name}
        </h3>

        {/* Progress Bar */}
        <div className="w-full">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-muted-foreground">Proficiency</span>
            <span className="text-xs font-medium text-foreground">
              {level}%
            </span>
          </div>

          <div className="w-full bg-muted/30 dark:bg-muted/20 rounded-full h-2.5 overflow-hidden relative">
            <motion.div
              key={isHovered ? "hovered" : "idle"} // reset animation on each hover
              initial={{ width: "0%" }}
              animate={{
                width: isHovered ? `${level}%` : "0%",
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1], // smooth power ease-out
              }}
              className="absolute left-0 top-0 h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${color}, ${color}aa)`,
                boxShadow: isHovered
                  ? `0 0 12px ${color}66, 0 0 24px ${color}33`
                  : "none",
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillCard;
