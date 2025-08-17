"use client"

import { Outlet } from "react-router-dom"
import { motion } from "framer-motion"
import Navbar from "../sections/Navbar"
import Footer from "../sections/Footer"

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="pt-16">
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}

export default MainLayout
