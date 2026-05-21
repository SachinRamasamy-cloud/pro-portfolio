import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './Dashboard/Hero'
import Projects from './Dashboard/Projects'
import Footer from './components/Footer'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ServicesPage from './pages/ServicesPage'
import BlogPage from './pages/BlogPage'
import ResumePage from './pages/ResumePage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import {
  HomeAboutSection,
  HomeBlogSection,
  HomeContactSection,
  HomeResumeSection,
  HomeServicesSection,
} from './pages/HomeSections'

const SITE_URL = 'https://sachinrtech.vercel.app'

const PAGE_SEO = {
  '/': {
    title: 'Sachin | SaaS & Web Application Developer',
    description:
      'Freelance SaaS and web application developer portfolio with production-ready projects, services, and contact details.',
    keywords: 'freelance developer, SaaS developer, web application developer, MERN stack developer, React portfolio',
    path: '/',
  },
  '/about': {
    title: 'About | Sachin Portfolio',
    description: 'Learn about Sachin\'s experience, technical strengths, and delivery approach for SaaS and web products.',
    keywords: 'about freelance developer, full stack profile, SaaS experience',
    path: '/about',
  },
  '/projects': {
    title: 'Projects | Sachin Portfolio',
    description: 'Selected SaaS and web application projects with stack, implementation scope, and outcome details.',
    keywords: 'MERN projects, SaaS portfolio projects, full stack case studies',
    path: '/projects',
  },
  '/contact': {
    title: 'Contact | Sachin Portfolio',
    description: 'Contact Sachin for SaaS and web application development, freelance collaboration, and project discussions.',
    keywords: 'hire freelance developer, contact SaaS developer, web app freelancer',
    path: '/contact',
  },
  '/blog': {
    title: 'Blog | Sachin Portfolio',
    description: 'Technical blog posts on SaaS architecture, frontend systems, backend APIs, and product delivery.',
    keywords: 'SaaS blog, React blog, Node.js API blog, engineering notes',
    path: '/blog',
  },
  '/services': {
    title: 'Services | Sachin Portfolio',
    description: 'Freelance services for SaaS MVPs, web application architecture, feature development, and optimization.',
    keywords: 'freelance services, SaaS MVP development, web app architecture service',
    path: '/services',
  },
  '/resume': {
    title: 'Resume | Sachin Portfolio',
    description: 'Professional resume overview with experience timeline, skills, and engagement availability.',
    keywords: 'developer resume, full stack resume, SaaS engineer CV',
    path: '/resume',
  },
  '404': {
    title: 'Page Not Found | Sachin Portfolio',
    description: 'The requested page was not found. Navigate to main sections of the portfolio.',
    keywords: '404 portfolio',
    path: '/404',
    robots: 'noindex,follow',
  },
}

function upsertMetaByName(name, content) {
  let element = document.head.querySelector(`meta[name="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute('name', name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertMetaByProperty(property, content) {
  let element = document.head.querySelector(`meta[property="${property}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute('property', property)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href) {
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', href)
}

function RouteSeo() {
  const location = useLocation()

  useEffect(() => {
    const config = PAGE_SEO[location.pathname] || PAGE_SEO['404']
    const canonicalUrl = `${SITE_URL}${config.path === '/' ? '' : config.path}`

    document.title = config.title
    upsertMetaByName('description', config.description)
    upsertMetaByName('keywords', config.keywords)
    upsertMetaByName('robots', config.robots || 'index,follow')
    upsertMetaByProperty('og:title', config.title)
    upsertMetaByProperty('og:description', config.description)
    upsertMetaByProperty('og:type', 'website')
    upsertMetaByProperty('og:url', canonicalUrl)
    upsertMetaByName('twitter:card', 'summary_large_image')
    upsertMetaByName('twitter:title', config.title)
    upsertMetaByName('twitter:description', config.description)
    upsertCanonical(canonicalUrl)
  }, [location.pathname])

  return null
}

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
      <Hero />
      <Projects />
      <HomeServicesSection />
      <HomeAboutSection />
      <HomeBlogSection />
      <HomeResumeSection />
      <HomeContactSection />
    </>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <RouteSeo />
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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
