import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";
import AnimateCard from "./AnimateCard";

function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      {/* <AnimateCard /> */}
      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <Contact />
    </main>
  );
}

export default Home;
