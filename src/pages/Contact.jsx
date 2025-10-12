import Form from "../components/sections/Form";
import { HiMail, HiLocationMarker, HiClock } from "react-icons/hi";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

function Contact() {
  return (
    <main className="min-h-screen page-transition">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="max-w-4xl mx-auto text-center">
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
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's discuss your next project
            and create something amazing together.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <div data-aos="fade-right">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-8">
                Let's Connect
              </h2>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center">
                    <HiMail className="w-6 h-6 text-black/85 dark:text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <p className="text-muted-foreground">hello@developer.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center">
                    <HiLocationMarker className="w-6 h-6 text-black/85 dark:text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Location</h3>
                    <p className="text-muted-foreground">San Francisco, CA</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center">
                    <HiClock className="w-6 h-6 text-black/85 dark:text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Response Time
                    </h3>
                    <p className="text-muted-foreground">Within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="font-semibold text-foreground mb-4">
                  Follow Me
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center
               text-cyan-500 dark:text-cyan-500
               hover:bg-primary-500 hover:text-white
               dark:hover:bg-primary-500 dark:hover:bg-black
               transition-colors cursor-fancy"
                  >
                    <FaTwitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center
               text-blue-600 dark:text-blue-600
               hover:bg-primary-600 hover:text-white
               dark:hover:bg-primary-600 dark:hover:bg-black
               transition-colors cursor-fancy"
                  >
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center
               text-gray-500 dark:text-gray-500
               hover:bg-foreground hover:text-background
               dark:hover:bg-foreground dark:hover:bg-black
               transition-colors cursor-fancy"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div data-aos="fade-left">
              <Form />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
