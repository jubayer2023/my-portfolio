"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";

import limonsDataImage from "../../../src/assets/limons data.png";
import bengaliPlaterImage from "../../../src/assets/bengali plater.png";
import bloodDonationImage from "../../../src/assets/blood donation2.png";
import brandshopImage from "../../../src/assets/brand-shop.png";
const allProjects = [
  {
    title: "Blood Donation Site",
    description:
      "A full-stack blood donation management system where users can register as donors, request blood, and manage donations. Includes authentication, secure backend, responsive design, and Firebase hosting.",
    image: bloodDonationImage, // replace with your project screenshot
    technologies: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    liveUrl: "https://blood-donation-site-6f47a.web.app",
    codeUrl: "https://github.com/jubayer2023/blood-donation-site-client",
    featured: true,
  },
  {
    title: "Bengali Platter",
    description:
      "A full-stack restaurant management application where users can explore traditional Bengali dishes, order food, and manage their accounts. Includes authentication, CRUD operations with JWT, secure backend, and Firebase hosting.",
    image: bengaliPlaterImage, // replace with a screenshot of your project
    technologies: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    liveUrl: "https://assignment-11-41e91.web.app",
    codeUrl: "https://github.com/jubayer2023/bengali-platter-client",
    featured: true,
  },
  {
    title: "Limon's Data Mastery",
    description:
      "A full-stack educational and template marketplace platform designed for data professionals. Admins and operators can manage blogs, posts, templates, and Excel course files, while general users can purchase templates, explore courses, and provide feedback. Features include a role-based dashboard, secure payments with Stripe & SSLCommerz sandbox, and seamless file handling for data-related learning.",
    image: limonsDataImage, // replace with screenshot
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Stripe",
      "SSLCommerz",
      "Firebase",
    ],
    liveUrl: "https://limon-sdatamastery.web.app/template",
    codeUrl: "https://github.com/jubayer2023/limon-s-data-mastery",
    featured: true,
  },
  {
    title: "BrandShop",
    description:
      "A full-stack brand shop web application where users can explore products, register/login with Firebase authentication, and add or manage items securely. Features include private routes, CRUD operations with MongoDB, and deployment on Firebase (client) and Vercel (server).",
    image: brandshopImage, // replace with your project screenshot
    technologies: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    liveUrl: "https://brandshop-auth-project.web.app/addProduct",
    codeUrl: "https://github.com/jubayer2023/assignment-10-client",
    featured: false,
  },
];

const Projects = () => {
  // const featuredProjects = [
  //   {
  //     title: "E-Commerce Platform",
  //     description:
  //       "Full-stack MERN application with user authentication, payment integration, and admin dashboard.",
  //     image: "/placeholder.svg?height=300&width=500",
  //     technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
  //     liveUrl: "https://ecommerce-demo.vercel.app",
  //     codeUrl: "https://github.com/username/ecommerce-platform",
  //     featured: true,
  //   },
  //   {
  //     title: "Task Management App",
  //     description:
  //       "Collaborative project management tool with real-time updates and drag-and-drop functionality.",
  //     image: "/placeholder.svg?height=300&width=500",
  //     technologies: ["React", "Firebase", "Tailwind CSS", "React DnD"],
  //     liveUrl: "https://taskmanager-demo.vercel.app",
  //     codeUrl: "https://github.com/username/task-manager",
  //     featured: true,
  //   },
  //   {
  //     title: "Social Media Dashboard",
  //     description:
  //       "Analytics dashboard for social media management with data visualization and scheduling.",
  //     image: "/placeholder.svg?height=300&width=500",
  //     technologies: ["React", "Node.js", "D3.js", "MongoDB"],
  //     liveUrl: "https://social-dashboard-demo.vercel.app",
  //     codeUrl: "https://github.com/username/social-dashboard",
  //     featured: true,
  //   },
  // ];
  const featuredProjects = allProjects.filter((project) => project.featured);
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-accent/8 to-primary/8 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-8 leading-tight"
          >
            Featured{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
              Projects
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed"
          >
            Here are some of my recent projects that showcase my skills in
            full-stack development and modern web technologies.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="glass-card p-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to="/projects"
            className="inline-flex items-center px-10 py-4 glass-card bg-gradient-to-r from-primary/20 to-secondary/20 text-foreground rounded-2xl font-semibold text-lg hover:glow-primary hover:scale-105 transition-all duration-500 group border border-primary/20"
          >
            View All Projects
            <motion.svg
              className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              whileHover={{ x: 5 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </motion.svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
