"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { FiStar } from "react-icons/fi";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "John delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise made our project a huge success.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO at StartupXYZ",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "Working with John was a game-changer for our startup. He transformed our ideas into a beautiful, functional web application that exceeded our expectations.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Design Director at CreativeAgency",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "John's ability to bring designs to life with pixel-perfect precision is remarkable. He's a true professional who delivers quality work on time.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Lee",
    role: "CEO at InnovateX",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "John is amazing! His coding skills and design sense helped our platform look professional and run flawlessly.",
    rating: 5,
  },
  {
    id: 5,
    name: "Linda Park",
    role: "Marketing Head at BrightAgency",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "Working with John was seamless. He communicates clearly and delivers quality code every time.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden min-h-screen">
      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
            What Clients Say
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Here's what some of my clients have to say about working with me.
          </p>
        </div>

        {/* Swiper Coverflow Carousel */}
        <Swiper
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            bulletClass:
              "swiper-pagination-bullet w-4 h-4 rounded-full bg-gray-300 opacity-70",
            bulletActiveClass:
              "swiper-pagination-bullet-active bg-primary opacity-100 scale-125",
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 50, // stretches side slides away from center
            depth: 200,
            modifier: 1,
            slideShadows: true,
          }}
          slidesPerView={1}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 10 }, // Extra small mobile
            480: { slidesPerView: 1.2, spaceBetween: 15 }, // Small mobile
            640: { slidesPerView: 1.5, spaceBetween: 20 }, // Tablets
            768: { slidesPerView: 2, spaceBetween: 25 }, // Small desktops
            1024: { slidesPerView: 2.2, spaceBetween: 30 }, // Medium desktops
            1280: { slidesPerView: 3, spaceBetween: 35 }, // Large desktops
          }}
          modules={[Autoplay, EffectCoverflow, Pagination]}
          className="w-full py-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="flex justify-center">
              <div className="glass-card p-6 md:p-10 text-center relative overflow-hidden rounded-2xl shadow-xl w-72 sm:w-80 md:w-96 transform transition-transform duration-500 swiper-slide-custom">
                {/* Top Gradient Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-t-xl" />

                {/* Stars */}
                <div className="flex justify-center mb-4 md:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="w-5 h-5 md:w-6 md:h-6 text-accent fill-current mx-1"
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-base md:text-lg text-foreground mb-6 md:mb-8 leading-relaxed italic font-light">
                  "{testimonial.content}"
                </blockquote>

                {/* Client Info */}
                <div className="flex flex-col md:flex-row items-center justify-center space-x-0 md:space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover ring-4 ring-primary/20 glass mb-3 md:mb-0"
                  />
                  <div className="text-center md:text-left">
                    <h4 className="font-semibold text-base md:text-lg text-foreground mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="text-muted-foreground text-sm md:text-base">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
