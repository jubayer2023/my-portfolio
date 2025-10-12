import ProjectCard from "../components/sections/ProjectCard";
import { motion } from "framer-motion";
import limonsDataImage from "../../src/assets/limons data.png";
import bengaliPlaterImage from "../../src/assets/bengali plater.png";
import bloodDonationImage from "../../src/assets/blood donation2.png";
import brandshopImage from "../../src/assets/brand-shop.png";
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

function Projects() {
  return (
    <main className="min-h-screen page-transition">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-8 leading-tight"
          >
            My{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
              Projects
            </span>
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A collection of projects showcasing my skills in MERN stack
            development, from full-stack applications to interactive user
            interfaces.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, index) => (
              <div
                key={project.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Projects;
