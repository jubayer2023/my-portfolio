"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiChevronDown, HiDownload, HiMail, HiHand } from "react-icons/hi";
import { Link } from "react-router-dom";
import profile from "../../assets/profile.png";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "MERN Stack Frontend Developer";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById("about");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
        <div className="absolute inset-0 opacity-40 dark:opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(100, 116, 139, 0.1) 0%, transparent 50%), 
                                radial-gradient(circle at 75% 75%, rgba(71, 85, 105, 0.1) 0%, transparent 50%)`,
            }}
          />
        </div>

        {/* Small Moving Glass Circle (same effect as big one) */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full glass animate-glow"
        />

        {/* Big Moving Glass Circle */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full glass animate-glow"
        >
          {/* <img
            src={profile}
            alt="profile"
            className="w-full h-full object-cover"
          /> */}
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 md:space-y-8"
        >
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center space-x-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm px-6 py-3 rounded-full border border-slate-200/50 dark:border-slate-700/50 shadow-lg"
          >
            <motion.div
              animate={{ rotate: [0, 20, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              <HiHand className="w-5 h-5 text-amber-500" />
            </motion.div>
            <p className="text-base md:text-lg font-medium text-slate-700 dark:text-slate-300">
              Hello, I am
            </p>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold text-slate-900 dark:text-white mb-4 leading-tight"
          >
            Md. Jubayer Sarker
          </motion.h1>

          {/* Typing Profession */}
          <div className="h-12 md:h-16 flex items-center justify-center">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-700 dark:text-slate-300"
            >
              {displayText}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-slate-600 dark:text-slate-400"
              >
                |
              </motion.span>
            </motion.h2>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-[90%] md:max-w-[70%] mx-auto leading-relaxed px-4"
          >
            Crafting beautiful, responsive web applications with modern
            technologies and bringing creative ideas to life through code.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
          >
            <Link
              to="/projects"
              className="w-full sm:w-auto bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-lg font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm text-slate-900 dark:text-white px-6 py-3 rounded-lg font-medium border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <HiMail className="w-5 h-5" />
              <span>Get In Touch</span>
            </Link>
            <button className="w-full sm:w-auto bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-700 dark:text-slate-300 px-6 py-3 rounded-lg font-medium border border-slate-200/50 dark:border-slate-700/50 hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
              <HiDownload className="w-5 h-5" />
              <span>Download CV</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Down Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <button
            onClick={scrollToNext}
            className="relative px-4 py-2 rounded-full flex flex-col items-center space-y-1 text-slate-800 font-bold dark:text-slate-300 bg-white/20 dark:bg-slate-800/5 border border-slate-400/95 dark:border-slate-400/95 hover:bg-white/95 dark:hover:bg-slate-800/90 hover:border-transparent transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
          >
            <span className="text-xs">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <HiChevronDown className="size-5" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
