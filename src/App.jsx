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
import KorlixDocs from './pages/KorlixDocs'
import KorlixAnnouncement from './components/KorlixAnnouncement'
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
        title="Sachin Ramasamy | Full-Stack Software Engineer"
        description="Full-stack engineering portfolio featuring adaptive learning, API infrastructure, distributed systems and compiler design."
        path="/"
      />
      <Hero />
      <Projects />
      <HomeServicesSection />
      <HomeAboutSection />
      <HomeBlogSection />
      <HomeResumeSection />
      <HomeContactSection />
      <KorlixAnnouncement />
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
          <Route path="/capabilities" element={<ServicesPage />} />
          <Route path="/services" element={<Navigate to="/capabilities" replace />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/korlix" element={<KorlixDocs />} />
          <Route path="/zoriqa" element={<Navigate to="/korlix" replace />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
