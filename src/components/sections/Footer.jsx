"use client";

import { motion } from "framer-motion";
import { FaTwitter, FaLinkedin, FaGithub, FaHeart } from "react-icons/fa";
import { HiMail, HiPhone } from "react-icons/hi";
import avatar from "../../assets/profile.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FaTwitter,
      href: "#",
      label: "Twitter",
      color: { light: "#50ded7", dark: "#50ded7" },
    },
    {
      icon: FaLinkedin,
      href: "#",
      label: "LinkedIn",
      color: { light: "#0478d6", dark: "#0A66C2" },
    },
    {
      icon: FaGithub,
      href: "https://github.com/jubayer2023",
      label: "GitHub",
      color: { light: "#a8a4a3", dark: "#fff" },
    },
  ];

  const quickLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Skills", to: "/#skills" },
    { name: "Projects", to: "/projects" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex flex-col items-start">
              {/* Avatar */}
              <div className="w-16 h-16 mb-4 rounded-full overflow-hidden border-4 border-green-700/70 dark:border-neutral-300/70">
                <img
                  src={avatar}
                  alt="profile-img"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Full Name */}
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4 leading-tight">
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
                  Md. Jubayer Sarker
                </span>
              </h2>

              <p className="text-muted-foreground mb-6 max-w-md">
                MERN Stack Frontend Developer passionate about creating
                beautiful, functional web applications that solve real-world
                problems and provide exceptional user experiences.
              </p>

              {/* Social Links (external) */}
              <div className="flex space-x-4">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" style={{ color: color.light }} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links (internal navigation using Link) */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary-600 transition-colors duration-200 cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info (keep external with <a>) */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <HiMail className="w-5 h-5 text-primary-600" />
                <a
                  href="mailto:jubayersarker400@gmail.com"
                  className="text-muted-foreground hover:text-primary-600 transition-colors duration-200 cursor-pointer"
                >
                  jubayersarker400@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <HiPhone className="w-5 h-5 text-primary-600" />
                <a
                  href="tel:+15551234567"
                  className="text-muted-foreground hover:text-primary-600 transition-colors duration-200 cursor-pointer"
                >
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm flex items-center">
            © {currentYear} Md. Jubayer Sarker. Made with{" "}
            <FaHeart className="w-4 h-4 text-red-500 mx-1" /> and lots of
            coffee.
          </p>
          <p className="text-muted-foreground text-sm mt-2 md:mt-0">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
