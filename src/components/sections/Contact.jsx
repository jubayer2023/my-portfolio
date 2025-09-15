"use client";

import { motion } from "framer-motion";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";
import Form from "./Form";

const Contact = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-tr from-secondary/5 via-transparent to-primary/5" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-10 right-10 w-64 h-64 bg-gradient-to-tl from-secondary/10 to-accent/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s" }}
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
            Get In{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
              Touch
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed"
          >
            Ready to bring your ideas to life? Let's discuss your next project
            and create something amazing together.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div data-aos="fade-right">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-card p-8 h-full"
            >
              <div className="space-y-8">
                <div>
                  <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                    Let's Connect
                  </h3>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    I'm always interested in hearing about new projects and
                    opportunities. Whether you have a question or just want to
                    say hi, feel free to reach out!
                  </p>
                </div>

                <div className="space-y-8">
                  <motion.div
                    className="flex items-center space-x-6 group"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-16 h-16 glass bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center group-hover:glow-primary transition-all duration-300">
                      <HiMail className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-foreground mb-1">
                        Email
                      </h4>
                      <p className="text-muted-foreground text-lg">
                        hello@developer.com
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-center space-x-6 group"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-16 h-16 glass bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center group-hover:glow-primary transition-all duration-300">
                      <HiPhone className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-foreground mb-1">
                        Phone
                      </h4>
                      <p className="text-muted-foreground text-lg">
                        +1 (555) 123-4567
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-center space-x-6 group"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-16 h-16 glass bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center group-hover:glow-primary transition-all duration-300">
                      <HiLocationMarker className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-foreground mb-1">
                        Location
                      </h4>
                      <p className="text-muted-foreground text-lg">
                        San Francisco, CA
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div data-aos="fade-left">
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
