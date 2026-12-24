import { Routes, Route, useLocation } from "react-router-dom"
import { lazy, Suspense, useEffect, useRef } from "react"
import { AnimatePresence, MotionConfig } from "framer-motion"
import Home from "@/views/Home"
import Footer from "./components/Footer"
import { Toaster } from "@/components/ui/sonner"
import Navbar from "./components/NavbarMenu"
import PageTransition from "./components/PageTransition"

// Home loads up front. Other pages load on demand so the first visit stays light.
const Products = lazy(() => import("./views/Products"))
const AboutUs = lazy(() => import("./views/WhyChooseUs"))
const OurBrandsAndPartners = lazy(() => import("./views/OurBrandsAndPartners"))
const OurProjects = lazy(() => import("./views/OurProjects"))
const ContactUsPage = lazy(() => import("./views/ContactUs"))
const CompanyProfile = lazy(() => import("./views/Company-Profile"))
const Blog = lazy(() => import("./views/Blog"))
const BlogPostPage = lazy(() => import("./views/BlogPost"))
const Industries = lazy(() => import("./views/Industries"))
const Locations = lazy(() => import("./views/Locations"))
const Location = lazy(() => import("./views/Location"))
const NotFound = lazy(() => import("./views/NotFound"))

function ScrollToTop() {
  const { pathname } = useLocation()

  const previous = useRef(pathname)

  useEffect(() => {
    const from = previous.current
    previous.current = pathname
    if (from === pathname) return
    // Switching product ranges stays at the list instead of jumping to the top.
    if (from.startsWith("/products") && pathname.startsWith("/products/")) return
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function AnimatedRoutes() {
  const location = useLocation();
  // Product ranges share one page, so moving between them does not replay the page transition.
  const pageKey = location.pathname.startsWith("/products") ? "/products" : location.pathname;

  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary" />}>
    <AnimatePresence mode="wait">
      <Routes location={location} key={pageKey}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/products/:category?" element={<PageTransition><Products /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutUs /></PageTransition>} />
        <Route path="/brands" element={<PageTransition><OurBrandsAndPartners /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><OurProjects /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactUsPage /></PageTransition>} />
        <Route path="/company-profile" element={<PageTransition><CompanyProfile /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
        <Route path="/blog/:slug" element={<PageTransition><BlogPostPage /></PageTransition>} />
        <Route path="/industries" element={<PageTransition><Industries /></PageTransition>} />
        <Route path="/locations" element={<PageTransition><Locations /></PageTransition>} />
        <Route path="/locations/:city" element={<PageTransition><Location /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
    </Suspense>
  );
}

/** The router is supplied by main.tsx in the browser and by entry-server.tsx at build time. */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Navbar />
      <main>
        <AnimatedRoutes />
      </main>
      <Footer />
      <Toaster />
    </MotionConfig>
  )
}
