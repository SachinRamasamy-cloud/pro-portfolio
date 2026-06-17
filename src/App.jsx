import { useEffect } from 'react'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './Dashboard/Hero'
import Projects from './Dashboard/Projects'
import Footer from './components/Footer'
import PageSeo from './components/PageSeo'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ServicesPage from './pages/ServicesPage'
import BlogPage from './pages/BlogPage'
import ResumePage from './pages/ResumePage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import ZoriqaDocs from './pages/ZoriqaDocs'
import ZoriqaAnnouncement from './components/ZoriqaAnnouncement'
import {
  HomeAboutSection,
  HomeBlogSection,
  HomeContactSection,
  HomeResumeSection,
  HomeServicesSection,
} from './pages/HomeSections'

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return null
}

function HomePage() {
  return (
    <>
      <PageSeo
        title="Sachin | SaaS & Web Application Developer"
        description="Freelance SaaS and web application developer portfolio with production-ready projects, services, and contact details."
        path="/"
      />
      <Hero />
      <Projects />
      <HomeServicesSection />
      <HomeAboutSection />
      <HomeBlogSection />
      <HomeResumeSection />
      <HomeContactSection />
      <ZoriqaAnnouncement />
    </>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <ScrollToTop />
      <Navbar />
      <main id="top">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/zoriqa" element={<ZoriqaDocs />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
