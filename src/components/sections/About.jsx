"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "../ui/Button";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/40 via-blue-50/30 to-purple-50/40 dark:from-slate-900/40 dark:via-emerald-900/20 dark:to-blue-900/30">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-card hover-lift"
            >
              <div className="p-8 md:p-10">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-8">
                  About Me
                </h2>

                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p className="text-lg">
                    I'm a passionate MERN Stack Frontend Developer with
                    expertise in building modern, scalable web applications. My
                    journey in web development started with a curiosity for
                    creating interactive user experiences and has evolved into a
                    comprehensive skill set spanning the entire development
                    stack.
                  </p>

                  <p>
                    With proficiency in{" "}
                    <strong className="text-foreground">MongoDB</strong>,{" "}
                    <strong className="text-foreground">Express.js</strong>,
                    <strong className="text-foreground"> React.js</strong>, and{" "}
                    <strong className="text-foreground">Node.js</strong>, I
                    create full-stack solutions that are both powerful and
                    user-friendly. I also leverage modern tools like
                    <strong className="text-foreground"> Firebase</strong> for
                    backend services,{" "}
                    <strong className="text-foreground">Tailwind CSS</strong>{" "}
                    for responsive design, and have a solid foundation in{" "}
                    <strong className="text-foreground">JavaScript</strong>,
                    <strong className="text-foreground"> CSS3</strong>, and{" "}
                    <strong className="text-foreground">HTML5</strong>.
                  </p>

                  <p>
                    I believe in writing clean, maintainable code and staying
                    up-to-date with the latest industry trends and best
                    practices. My goal is to create digital experiences that not
                    only look great but also provide exceptional functionality
                    and performance.
                  </p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="mt-8"
                >
                  <div className="flex flex-wrap gap-3 mb-6">
                    {[
                      "Problem Solving",
                      "Team Collaboration",
                      "Continuous Learning",
                      "User-Centric Design",
                    ].map((trait, index) => (
                      <motion.span
                        key={trait}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="glass px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 text-primary dark:text-primary-300 rounded-full text-sm font-medium hover-lift"
                      >
                        {trait}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Link to="/about">
                      <Button
                        variant="primary"
                        size="md"
                        className="group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        Learn More About Me
                        <motion.span
                          className="ml-2 inline-block"
                          animate={{ x: [0, 4, 0] }}
                          transition={{
                            duration: 1.5,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                          }}
                        >
                          →
                        </motion.span>
                      </Button>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <div data-aos="fade-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-card hover-lift relative z-10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 dark:from-primary/20 dark:via-secondary/20 dark:to-accent/20"></div>
                <div className="relative z-10 p-8 md:p-10">
                  <div className="space-y-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-2xl">🚀</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">
                          Fast Development
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          Rapid prototyping and efficient coding
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-2xl">💡</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">
                          Creative Solutions
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          Innovative approaches to complex problems
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-2xl">🎯</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">
                          Goal-Oriented
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          Focused on delivering results that matter
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur-xl animate-pulse-slow"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-secondary/30 to-accent/30 rounded-full blur-xl animate-float"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
