"use client"

import { motion } from "framer-motion"
import SkillCard from "./SkillCard"
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiFirebase,
  SiGit,
  SiVisualstudiocode,
  SiFigma,
} from "react-icons/si"

const Skills = () => {
  const skills = [
    { name: "React.js", icon: SiReact, level: 95, color: "#61DAFB" },
    { name: "Node.js", icon: SiNodedotjs, level: 90, color: "#339933" },
    { name: "MongoDB", icon: SiMongodb, level: 85, color: "#47A248" },
    { name: "Express.js", icon: SiExpress, level: 88, color: "#000000" },
    { name: "JavaScript", icon: SiJavascript, level: 92, color: "#F7DF1E" },
    { name: "HTML5", icon: SiHtml5, level: 95, color: "#E34F26" },
    { name: "CSS3", icon: SiCss3, level: 90, color: "#1572B6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, level: 88, color: "#06B6D4" },
    { name: "Firebase", icon: SiFirebase, level: 82, color: "#FFCA28" },
    { name: "Git", icon: SiGit, level: 85, color: "#F05032" },
    { name: "VS Code", icon: SiVisualstudiocode, level: 90, color: "#007ACC" },
    { name: "Figma", icon: SiFigma, level: 75, color: "#F24E1E" },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-indigo-50/30 to-purple-50/40 dark:from-slate-900/40 dark:via-indigo-900/20 dark:to-purple-900/30">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16" data-aos="fade-up">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-6"
          >
            My Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            A comprehensive toolkit of modern technologies and frameworks that I use to build exceptional web
            applications.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SkillCard {...skill} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass-card hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 dark:from-primary/10 dark:via-secondary/10 dark:to-accent/10"></div>
            <div className="relative z-10 p-8 md:p-12">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                Always Learning
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg">
                Technology evolves rapidly, and I'm committed to staying current with the latest trends, tools, and best
                practices in web development. I regularly explore new frameworks, attend workshops, and contribute to
                open-source projects.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
