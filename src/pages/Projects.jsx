import ProjectCard from "../components/sections/ProjectCard";
import { Heading } from "../components/ui/Typography";

const allProjects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack MERN application with user authentication, payment integration, and admin dashboard. Features include product management, shopping cart, order tracking, and responsive design.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT"],
    liveUrl: "https://ecommerce-demo.vercel.app",
    codeUrl: "https://github.com/username/ecommerce-platform",
    featured: true,
  },
  {
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates, drag-and-drop functionality, team collaboration features, and progress tracking.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React", "Firebase", "Tailwind CSS", "React DnD"],
    liveUrl: "https://taskmanager-demo.vercel.app",
    codeUrl: "https://github.com/username/task-manager",
    featured: true,
  },
  {
    title: "Weather Dashboard",
    description:
      "Interactive weather application with location-based forecasts, weather maps, historical data, and personalized weather alerts.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React", "OpenWeather API", "Chart.js", "CSS3"],
    liveUrl: "https://weather-dashboard-demo.vercel.app",
    codeUrl: "https://github.com/username/weather-dashboard",
    featured: false,
  },
  {
    title: "Social Media Dashboard",
    description:
      "Analytics dashboard for social media management with data visualization, post scheduling, engagement metrics, and multi-platform integration.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React", "Node.js", "D3.js", "MongoDB", "Express"],
    liveUrl: "https://social-dashboard-demo.vercel.app",
    codeUrl: "https://github.com/username/social-dashboard",
    featured: true,
  },
  {
    title: "Recipe Finder App",
    description:
      "Recipe discovery platform with ingredient-based search, nutritional information, meal planning, and user recipe collections.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React", "Spoonacular API", "Firebase", "Tailwind CSS"],
    liveUrl: "https://recipe-finder-demo.vercel.app",
    codeUrl: "https://github.com/username/recipe-finder",
    featured: false,
  },
  {
    title: "Fitness Tracker",
    description:
      "Personal fitness tracking application with workout logging, progress visualization, goal setting, and social features for motivation.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React", "Node.js", "MongoDB", "Chart.js", "Express"],
    liveUrl: "https://fitness-tracker-demo.vercel.app",
    codeUrl: "https://github.com/username/fitness-tracker",
    featured: false,
  },
];

function Projects() {
  return (
    <main className="min-h-screen page-transition">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="max-w-7xl mx-auto text-center">
          <Heading
            level={1}
            className="mb-6 bg-gradient-to-r from-slate-700 via-slate-900/30 to-amber-800  dark:bg-gradient-to-r dark:from-primary dark:via-secondary dark:to-accent bg-clip-text text-transparent "
          >
            My Projects
          </Heading>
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
