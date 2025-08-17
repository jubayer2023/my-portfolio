"use client"

import { motion } from "framer-motion"
import { FaTwitter, FaLinkedin, FaGithub, FaHeart } from "react-icons/fa"
import { HiMail, HiPhone } from "react-icons/hi"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaTwitter, href: "#", label: "Twitter", color: "hover:text-blue-400" },
    { icon: FaLinkedin, href: "#", label: "LinkedIn", color: "hover:text-blue-600" },
    { icon: FaGithub, href: "#", label: "GitHub", color: "hover:text-gray-600" },
  ]

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-secondary-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">JD</span>
                </div>
                <span className="text-xl font-serif font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  John Doe
                </span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                MERN Stack Frontend Developer passionate about creating beautiful, functional web applications that
                solve real-world problems and provide exceptional user experiences.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-10 h-10 bg-accent rounded-lg flex items-center justify-center transition-colors duration-300 cursor-fancy ${color}`}
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary-600 transition-colors duration-200 cursor-fancy"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-semibold text-foreground mb-4">Get In Touch</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <HiMail className="w-5 h-5 text-primary-600" />
                  <a
                    href="mailto:hello@developer.com"
                    className="text-muted-foreground hover:text-primary-600 transition-colors duration-200 cursor-fancy"
                  >
                    hello@developer.com
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <HiPhone className="w-5 h-5 text-primary-600" />
                  <a
                    href="tel:+15551234567"
                    className="text-muted-foreground hover:text-primary-600 transition-colors duration-200 cursor-fancy"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-muted-foreground text-sm flex items-center">
            © {currentYear} John Doe. Made with <FaHeart className="w-4 h-4 text-red-500 mx-1" />
            and lots of coffee.
          </p>
          <p className="text-muted-foreground text-sm mt-2 md:mt-0">Built with React, Tailwind CSS & Framer Motion</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
