"use client"

import { RouterProvider } from "react-router-dom"
import { ThemeProvider } from "./context/ThemeContext"
import { router } from "./routes"
import "./index.css"
import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

function App() {
  useEffect(() => {
    // Initialize AOS for scroll animations
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 100,
    })
  }, [])

  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App
