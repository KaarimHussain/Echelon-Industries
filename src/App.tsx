import { Routes, Route, useLocation } from "react-router-dom"
import { lazy, Suspense, useEffect, useRef } from "react"
import Home from "@/views/Home"
import Footer from "./components/Footer"
import Header from "./components/Header"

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

/** Every new page starts at its top. */
function ScrollToTop() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

/** The router is supplied by main.tsx in the browser and by entry-server.tsx at build time. */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="content" tabIndex={-1} className="outline-none">
        <Suspense fallback={<p className="wrap min-h-screen py-16 text-2xl">Loading the page, please wait.</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:category?" element={<Products />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/brands" element={<OurBrandsAndPartners />} />
            <Route path="/projects" element={<OurProjects />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/company-profile" element={<CompanyProfile />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/locations/:city" element={<Location />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
