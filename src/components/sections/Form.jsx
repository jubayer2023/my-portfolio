"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { HiMail, HiUser, HiChat, HiCheck, HiX } from "react-icons/hi"

const Form = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm()

  const watchedFields = watch()

  const onSubmit = async (data) => {
    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log("Form submitted:", data)
      setSubmitStatus("success")
      reset()
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus(null), 5000)
    }
  }

  const inputClasses = (fieldName) => `
    w-full px-4 py-3 pl-12 border rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
    ${
      errors[fieldName]
        ? "border-red-500 bg-red-50 dark:bg-red-900/20"
        : watchedFields[fieldName]
          ? "border-green-500 bg-green-50 dark:bg-green-900/20"
          : "border-border bg-background hover:border-primary-300"
    }
  `

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-card border border-border rounded-2xl p-8 shadow-lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Full Name *
          </label>
          <div className="relative">
            <HiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              id="name"
              type="text"
              className={inputClasses("name")}
              placeholder="Enter your full name"
              {...register("name", {
                required: "Name is required",
                minLength: { value: 2, message: "Name must be at least 2 characters" },
              })}
            />
            {watchedFields.name && !errors.name && (
              <HiCheck className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
            )}
          </div>
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-red-500 flex items-center"
            >
              <HiX className="w-4 h-4 mr-1" />
              {errors.name.message}
            </motion.p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email Address *
          </label>
          <div className="relative">
            <HiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              id="email"
              type="email"
              className={inputClasses("email")}
              placeholder="Enter your email address"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
            />
            {watchedFields.email && !errors.email && (
              <HiCheck className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
            )}
          </div>
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-red-500 flex items-center"
            >
              <HiX className="w-4 h-4 mr-1" />
              {errors.email.message}
            </motion.p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
            Message *
          </label>
          <div className="relative">
            <HiChat className="absolute left-4 top-4 text-muted-foreground w-5 h-5" />
            <textarea
              id="message"
              rows={5}
              className={`${inputClasses("message")} resize-none`}
              placeholder="Tell me about your project..."
              {...register("message", {
                required: "Message is required",
                minLength: { value: 10, message: "Message must be at least 10 characters" },
                maxLength: { value: 500, message: "Message must be less than 500 characters" },
              })}
            />
            {watchedFields.message && !errors.message && (
              <HiCheck className="absolute right-4 top-4 text-green-500 w-5 h-5" />
            )}
          </div>
          <div className="flex justify-between items-center mt-2">
            {errors.message ? (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-500 flex items-center"
              >
                <HiX className="w-4 h-4 mr-1" />
                {errors.message.message}
              </motion.p>
            ) : (
              <div />
            )}
            <span className="text-sm text-muted-foreground">{watchedFields.message?.length || 0}/500</span>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2
            ${
              isSubmitting
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-gradient-to-r from-primary-600 to-secondary-600 text-white hover:shadow-lg cursor-fancy"
            }
          `}
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <HiMail className="w-5 h-5" />
              <span>Send Message</span>
            </>
          )}
        </motion.button>

        {/* Status Messages */}
        {submitStatus && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
              p-4 rounded-lg flex items-center space-x-2
              ${
                submitStatus === "success"
                  ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300"
                  : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"
              }
            `}
          >
            {submitStatus === "success" ? (
              <>
                <HiCheck className="w-5 h-5" />
                <span>Message sent successfully! I'll get back to you soon.</span>
              </>
            ) : (
              <>
                <HiX className="w-5 h-5" />
                <span>Failed to send message. Please try again.</span>
              </>
            )}
          </motion.div>
        )}
      </form>
    </motion.div>
  )
}

export default Form
