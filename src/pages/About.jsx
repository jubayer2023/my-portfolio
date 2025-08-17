"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import AOS from "aos";
import {
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaAward,
  FaDownload,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { Heading, Text } from "../components/ui/Typography";

function About() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const education = [
    {
      degree: "Bachelor of Computer Science",
      institution: "University of Technology",
      year: "2020-2024",
      description:
        "Specialized in Full-Stack Development and Software Engineering",
    },
    {
      degree: "Full-Stack Web Development Bootcamp",
      institution: "Tech Academy",
      year: "2023",
      description: "Intensive program focusing on MERN Stack development",
    },
  ];

  const experience = [
    {
      position: "Frontend Developer",
      company: "Tech Solutions Inc.",
      period: "2023 - Present",
      description:
        "Developing responsive web applications using React.js, Next.js, and modern CSS frameworks. Collaborated with design teams to implement pixel-perfect UI/UX designs.",
    },
    {
      position: "Junior Web Developer",
      company: "Digital Agency",
      period: "2022 - 2023",
      description:
        "Built and maintained client websites using HTML, CSS, JavaScript, and WordPress. Improved website performance and SEO optimization.",
    },
  ];

  const achievements = [
    "Built 15+ responsive web applications",
    "Contributed to 5+ open-source projects",
    "Achieved 98% client satisfaction rate",
    "Optimized applications for 40% better performance",
  ];

  return (
    <div className="min-h-screen  pb-16">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-24 h-24 bg-secondary/20 rounded-full blur-2xl animate-float"
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            delay: 1,
          }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Heading
              level={1}
              className="mb-6 bg-gradient-to-r from-slate-900 via-slate-900/30 to-neutral-800  dark:bg-gradient-to-r dark:from-primary dark:via-secondary dark:to-accent bg-clip-text text-transparent "
            >
              About Me
            </Heading>
            <Text
              size="lg"
              className="mb-8 leading-relaxed text-muted-foreground"
            >
              I'm a passionate MERN Stack Frontend Developer with a love for
              creating beautiful, functional, and user-friendly web
              applications. With expertise in modern technologies and a keen eye
              for design, I bring ideas to life through code.
            </Text>

            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <motion.div
                className="flex items-center gap-2 text-muted-foreground glass-card px-4 py-2"
                whileHover={{ scale: 1.05 }}
              >
                <FaMapMarkerAlt className="text-primary" />
                <span>New York, USA</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2 text-muted-foreground glass-card px-4 py-2"
                whileHover={{ scale: 1.05 }}
              >
                <FaEnvelope className="text-primary" />
                <span>john@example.com</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2 text-muted-foreground glass-card px-4 py-2"
                whileHover={{ scale: 1.05 }}
              >
                <FaPhone className="text-primary" />
                <span>+1 (555) 123-4567</span>
              </motion.div>
            </div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="primary"
                size="lg"
                className="group animate-glow"
              >
                <FaDownload className="mr-2 group-hover:animate-bounce" />
                Download Resume
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16" data-aos="fade-up">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <Heading
              level={2}
              className="mb-4 flex items-center justify-center gap-3"
            >
              <FaGraduationCap className="text-primary" />
              Education
            </Heading>
            <Text className="text-muted-foreground max-w-2xl mx-auto">
              My academic journey and continuous learning path
            </Text>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="p-6"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <Heading level={3} className="mb-2 text-primary">
                  {edu.degree}
                </Heading>
                <Text className="font-medium mb-1">{edu.institution}</Text>
                <Text size="sm" className="text-muted-foreground mb-3">
                  {edu.year}
                </Text>
                <Text size="sm">{edu.description}</Text>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16" data-aos="fade-up">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <Heading
              level={2}
              className="mb-4 flex items-center justify-center gap-3"
            >
              <FaBriefcase className="text-primary" />
              Experience
            </Heading>
            <Text className="text-muted-foreground max-w-2xl mx-auto">
              Professional experience and career highlights
            </Text>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {experience.map((exp, index) => (
              <Card
                key={index}
                className="p-6"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <Heading level={3} className="mb-1 text-primary">
                      {exp.position}
                    </Heading>
                    <Text className="font-medium">{exp.company}</Text>
                  </div>
                  <Text
                    size="sm"
                    className="text-muted-foreground mt-2 md:mt-0"
                  >
                    {exp.period}
                  </Text>
                </div>
                <Text size="sm">{exp.description}</Text>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16" data-aos="fade-up">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <Heading
              level={2}
              className="mb-4 flex items-center justify-center gap-3"
            >
              <FaAward className="text-primary" />
              Achievements
            </Heading>
            <Text className="text-muted-foreground max-w-2xl mx-auto">
              Key milestones and accomplishments in my career
            </Text>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="p-4 text-center"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <FaCode className="text-primary text-2xl mx-auto mb-3" />
                <Text size="sm" className="font-medium">
                  {achievement}
                </Text>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
