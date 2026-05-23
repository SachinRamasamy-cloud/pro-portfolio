import { useState, useEffect } from 'react'
import { motion as Motion } from 'framer-motion'
import heroImage from '../assets/hero.jpg'
import heroPng from '../assets/hero.png'
import giftyImage from '../assets/gifty.webp'
import pulseImage from '../assets/pulse.webp'
import zenkaiImage from '../assets/zenkai.webp'

const IMAGES = [
  { src: heroImage, alt: 'Sachin portrait 1' },
  { src: heroPng, alt: 'Sachin portrait 2' },
  { src: giftyImage, alt: 'Project showcase' },
  { src: pulseImage, alt: 'Project showcase' },
  { src: zenkaiImage, alt: 'Project showcase' },
]

const TECH_BADGES = ['SaaS', 'Web Applications', 'React', 'Node.js', 'API Architecture', 'MongoDB']

const FREELANCE_HIGHLIGHTS = [
  { label: 'Hourly Pricing', value: '$15/hr' },
  { label: 'Project Type', value: 'SaaS + Web Apps' },
  { label: 'Availability', value: '20+ hrs/week' },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % IMAGES.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setAutoPlay(false)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % IMAGES.length)
    setAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + IMAGES.length) % IMAGES.length)
    setAutoPlay(false)
  }
  return (
    <section id="top" className="relative px-6 py-10 md:px-12 md:py-14">
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-6xl items-center gap-8 md:grid-cols-2">
        <div className="max-w-2xl">
          <p className="hero-kicker">
            <i className="fa-solid fa-code-branch mr-2" aria-hidden="true" />
            Freelance SaaS & Web Application Expert
          </p>

          <h1 className="font-display text-4xl leading-tight text-text-primary md:text-6xl">
            I Build SaaS Products And Web Applications End-to-End.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
            I help founders and businesses plan, build, and ship reliable web products with clean frontend, scalable backend, and practical deployment structure.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {TECH_BADGES.map((tag) => (
              <span key={tag} className="tech-chip">{tag}</span>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {FREELANCE_HIGHLIGHTS.map((item) => (
              <article key={item.label} className="hero-highlight-card">
                <p className="hero-highlight-label">{item.label}</p>
                <p className="hero-highlight-value">{item.value}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              <i className="fa-solid fa-layer-group mr-2" aria-hidden="true" />
              View Projects
            </a>
            <button type="button" className="btn-secondary" title="Add resume link later">
              <i className="fa-solid fa-file-lines mr-2" aria-hidden="true" />
              Resume
            </button>
            <a href="#contact" className="btn-secondary">
              <i className="fa-regular fa-message mr-2" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>

        <div className="hero-image-wrap relative w-full">
          <div className="relative h-full w-full">
            {/* Carousel Container */}
            <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-2xl">
              <Motion.div
                initial={{ x: 0 }}
                animate={{ x: `calc(-${currentSlide * 100}%)` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="flex h-full w-full"
              >
                {IMAGES.map((image, index) => (
                  <Motion.div
                    key={index}
                    className="relative h-full w-full flex-shrink-0 px-3 md:px-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Motion.div
                      animate={{
                        scale: index === currentSlide ? 1 : 0.85,
                        opacity: Math.abs(index - currentSlide) <= 1 ? 1 : 0.3,
                      }}
                      transition={{ duration: 0.6 }}
                      className="h-full w-full overflow-hidden rounded-2xl shadow-2xl"
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </Motion.div>
                  </Motion.div>
                ))}
              </Motion.div>

              {/* Navigation Arrows */}
              <button
                type="button"
                onClick={prevSlide}
                className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white transition-all hover:bg-white/40 md:left-4 md:p-4"
                aria-label="Previous slide"
              >
                <i className="fa-solid fa-chevron-left text-lg md:text-xl" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white transition-all hover:bg-white/40 md:right-4 md:p-4"
                aria-label="Next slide"
              >
                <i className="fa-solid fa-chevron-right text-lg md:text-xl" aria-hidden="true" />
              </button>
            </div>

            {/* Dot Indicators */}
            <div className="mt-6 flex justify-center gap-3">
              {IMAGES.map((_, index) => (
                <Motion.button
                  key={index}
                  type="button"
                  onClick={() => goToSlide(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`rounded-full transition-all ${
                    index === currentSlide
                      ? 'h-3 w-8 bg-accent'
                      : 'h-3 w-3 bg-border hover:bg-text-secondary'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Slide Counter */}
            <div className="mt-4 text-center text-sm text-text-secondary">
              {currentSlide + 1} / {IMAGES.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
