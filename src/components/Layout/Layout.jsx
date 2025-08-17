import Navbar from "../sections/Navbar"
import Footer from "../sections/Footer"

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
