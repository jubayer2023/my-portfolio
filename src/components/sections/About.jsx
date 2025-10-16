"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

import { motion } from "framer-motion";

import slide1 from "../../assets/slide-3.jpeg";
import slide2 from "../../assets/slide-4.jpeg";
import slide3 from "../../assets/slide-5.jpeg";

const slides = [
  {
    icon: "🚀",
    title: "Fast Development",
    text: "Rapid prototyping and efficient coding.",
    image: slide1,
  },
  {
    icon: "💡",
    title: "Creative Solutions",
    text: "Innovative approaches to complex problems.",
    image: slide2,
  },
  {
    icon: "🎯",
    title: "Goal-Oriented",
    text: "Focused on delivering results that matter.",
    image: slide3,
  },
];

const About = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/40 via-blue-50/30 to-purple-50/40 dark:from-slate-900/40 dark:via-emerald-900/20 dark:to-blue-900/30"></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 justify-items-center items-center">
        {/* Left side Carousel */}
        <div className="w-full max-w-md md:max-w-lg relative overflow-hidden rounded-2xl">
          {/* Rotating Conic Gradient Border (like ::before) */}
          <motion.div
            className="absolute  rounded-2xl z-0"
            style={{
              background:
                "conic-gradient(from 0deg at 50% 50%, #ff006e 0deg, #f9c80e 72deg, #3a86ff 144deg, #00b4d8 216deg, #06d6a0 288deg, #ff006e 360deg)",
              // width: "50%",
              // height: "150%",
              inset: "5% -50% 5% -50% ",
            }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          />

          {/* Inner Dark Layer (like ::after) */}
          <div
            className="absolute inset-0 rounded-2xl z-10"
            style={{
              inset: "2px",
              backgroundColor: "#0a0b0b",
              borderRadius: "16px",
            }}
          />

          {/* Glass Card Content */}
          <div className="relative z-20 w-full p-6 md:p-10 flex flex-col justify-between">
            {/* Fixed Heading */}
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-6">
              About Me
            </h2>

            {/* Sliding Text */}
            <div className="h-32 md:h-32 mb-4">
              <Swiper
                spaceBetween={20}
                modules={[Autoplay]}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={true}
              >
                {slides.map((slide, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="flex items-center space-x-4 h-full">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-2xl">{slide.icon}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">
                          {slide.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {slide.text}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Fixed Button */}
            <div>
              <button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-6 py-2 rounded-lg shadow-lg transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Right Image Carousel */}
        <div className="w-full max-w-md md:max-w-lg">
          <Swiper
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: true,
            }}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            modules={[Autoplay, EffectCoverflow]}
            className="h-64 md:h-72 lg:h-80"
          >
            {slides.map((slide, idx) => (
              <SwiperSlide key={idx} className="w-64 sm:w-72 md:w-80 lg:w-96">
                <div className="relative w-full h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default About;
