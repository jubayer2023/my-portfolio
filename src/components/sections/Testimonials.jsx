"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "John delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise made our project a huge success.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO at StartupXYZ",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "Working with John was a game-changer for our startup. He transformed our ideas into a beautiful, functional web application that exceeded our expectations.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Design Director at CreativeAgency",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "John's ability to bring designs to life with pixel-perfect precision is remarkable. He's a true professional who delivers quality work on time.",
    rating: 5,
  },
]

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-24 relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
      <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-primary/8 to-secondary/8 rounded-full blur-3xl animate-pulse opacity-60" />
      <div
        className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-secondary/8 to-accent/8 rounded-full blur-3xl animate-pulse opacity-40"
        style={{ animationDelay: "3s" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient leading-tight">
            What Clients Say
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Don't just take my word for it. Here's what some of my clients have to say about working with me.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

            <div className="flex justify-center mb-8">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                >
                  <FiStar className="w-8 h-8 text-accent fill-current mx-1" />
                </motion.div>
              ))}
            </div>

            <blockquote className="text-2xl md:text-3xl text-foreground mb-12 leading-relaxed italic font-light">
              "{testimonials[currentIndex].content}"
            </blockquote>

            <div className="flex items-center justify-center space-x-6">
              <motion.img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-20 h-20 rounded-full object-cover ring-4 ring-primary/20 glass"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              />
              <div className="text-left">
                <h4 className="font-semibold text-xl text-foreground mb-2">{testimonials[currentIndex].name}</h4>
                <p className="text-muted-foreground text-lg">{testimonials[currentIndex].role}</p>
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center items-center mt-12 space-x-8">
            <motion.button
              onClick={prevTestimonial}
              className="glass-card p-4 rounded-2xl hover:glow-primary transition-all duration-300 border border-primary/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronLeft className="w-8 h-8 text-primary" />
            </motion.button>

            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index)
                    setIsAutoPlaying(false)
                  }}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary glow-primary scale-125"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.8 }}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              className="glass-card p-4 rounded-2xl hover:glow-primary transition-all duration-300 border border-primary/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronRight className="w-8 h-8 text-primary" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
