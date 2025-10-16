"use client";

import { motion } from "framer-motion";
import { forwardRef } from "react";
import { cn } from "../../utils/cn";

const Card = forwardRef(
  (
    { children, variant = "default", className = "", hover = true, ...props },
    ref
  ) => {
    const baseClasses =
      "rounded-3xl transition-all duration-500 relative overflow-hidden group";

    const variants = {
      default:
        "bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-gray-100 border border-gray-200/60 dark:border-gray-700/60 shadow-xl dark:shadow-2xl dark:shadow-gray-900/50 backdrop-blur-sm",
      glass:
        "backdrop-blur-xl bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-600/30 shadow-2xl dark:shadow-gray-900/60 before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-500",
      gradient:
        "bg-gradient-to-br from-indigo-50/80 via-purple-50/80 to-pink-50/80 dark:from-indigo-950/40 dark:via-purple-950/40 dark:to-pink-950/40 border border-indigo-200/50 dark:border-indigo-700/50 shadow-xl dark:shadow-2xl dark:shadow-indigo-900/30 backdrop-blur-md",
    };

    const hoverClasses = hover
      ? "hover:shadow-3xl dark:hover:shadow-gray-900/70 hover:-translate-y-3 hover:scale-[1.03] hover:rotate-1"
      : "";

    return (
      <motion.div
        ref={ref}
        className={cn(baseClasses, variants[variant], hoverClasses, className)}
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

export default Card;
