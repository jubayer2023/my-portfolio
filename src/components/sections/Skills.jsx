"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SkillCard from "./SkillCard";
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
} from "react-icons/si";

const Skills = () => {
  const [activeIndex, setActiveIndex] = useState(null);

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
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background & heading same as before */}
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
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SkillCard
                {...skill}
                index={index}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
