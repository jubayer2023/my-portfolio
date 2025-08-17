import { createBrowserRouter } from "react-router-dom"
import MainLayout from "../components/Layout/MainLayout"
import Home from "../pages/Home"
import About from "../pages/About"
import Projects from "../pages/Projects"
import Contact from "../pages/Contact"
import NotFound from "../pages/NotFound"

// Main application routes with MainLayout
const mainRoutes = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      index: true,
      element: <Home />,
    },
    {
      path: "about",
      element: <About />,
    },
    {
      path: "projects",
      element: <Projects />,
    },
    {
      path: "contact",
      element: <Contact />,
    },
  ],
}

// Future: Admin routes with different layout
// const adminRoutes = {
//   path: "/admin",
//   element: <AdminLayout />,
//   children: [
//     {
//       index: true,
//       element: <AdminDashboard />,
//     },
//   ],
// }

// Error routes
const errorRoutes = {
  path: "*",
  element: <NotFound />,
}

// Router configuration
export const router = createBrowserRouter([
  mainRoutes,
  // adminRoutes, // Uncomment when needed
  errorRoutes,
])

export default router
