"use client";

import { motion } from "framer-motion";
import { HiExternalLink, HiCode, HiStar } from "react-icons/hi";

const ProjectCard = ({
  title,
  description,
  image,
  technologies,
  liveUrl,
  codeUrl,
  featured,
}) => {
  return (
    <motion.div
      whileHover={{ y: -10, rotateY: 5 }}
      transition={{ duration: 0.3 }}
      className="relative bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-fancy"
    >
      {/* Project Image */}
      <div className="relative overflow-hidden">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay with action buttons */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <motion.a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <HiExternalLink className="w-5 h-5" />
          </motion.a>
          <motion.a
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <HiCode className="w-5 h-5" />
          </motion.a>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 relative">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary-600 transition-colors flex items-center gap-2">
            {title}
            {featured && (
              <HiStar
                className="w-5 h-5 text-yellow-400 drop-shadow-sm"
                title="Featured Project"
              />
            )}
          </h3>
        </div>

        <p className="text-muted-foreground mb-4 line-clamp-3">{description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex space-x-4">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors"
          >
            <HiExternalLink className="w-4 h-4" />
            <span>Live Demo</span>
          </a>
          <a
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-muted-foreground hover:text-foreground font-medium text-sm transition-colors"
          >
            <HiCode className="w-4 h-4" />
            <span>View Code</span>
          </a>
        </div>
      </div>

      {/* Decorative hover glow */}
      <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-primary-400/20 to-secondary-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

export default ProjectCard;
