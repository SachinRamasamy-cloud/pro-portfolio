import React, { useState, useEffect } from 'react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const images = [
    '/hero-image.jpg',
    '/hero-image-2.jpg', 
    '/hero-image-3.jpg'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative bg-bg min-h-screen flex flex-col justify-center pt-32 pb-20 overflow-hidden selection:bg-accent/30">
      
      {/* Centered Ambient Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none"></div>

      {/* Top Section: Centered Typography & Actions */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-8">
        
        {/* Minimalist Pill */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-border/40 bg-surface-elevated/20 backdrop-blur-sm shadow-sm transition-all hover:bg-surface-elevated/40">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="font-body text-text-secondary text-xs uppercase tracking-widest font-semibold">
            Web & SaaS Developer
          </span>
        </div>

        {/* Classic Centered Headline */}
        <h1 className="font-display text-text-primary text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.1] tracking-tight">
          Building elegant <br className="hidden sm:block" />
          <span className="text-accent italic font-light pr-2">digital</span> solutions.
        </h1>

        <p className="font-body text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed mx-auto">
          Hi, I'm Sachin. I specialize in architecting and delivering high-performance, scalable web applications from end to end.
        </p>

        {/* Tech Stack - Clean layout */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {['React', 'Node.js', 'MongoDB', 'Express'].map((tech) => (
            <span key={tech} className="px-4 py-1.5 text-sm font-body font-medium text-text-secondary border border-border/40 rounded-full bg-bg/50 shadow-sm">
              {tech}
            </span>
          ))}
        </div>
        
        {/* Call to Actions - Centered */}
        <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
          <a 
            href="/projects" 
            className="group flex items-center gap-2 bg-text-primary text-bg px-8 py-3.5 rounded-full font-body font-medium hover:bg-accent hover:text-white transition-all duration-300 shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5"
          >
            Explore Projects
          </a>
          <a 
            href="/contact" 
            className="group flex items-center gap-2 bg-surface-elevated text-text-primary border border-border px-8 py-3.5 rounded-full font-body font-medium hover:border-accent hover:text-accent transition-all duration-300 shadow-sm hover:-translate-y-0.5"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Bottom Section: Cinematic Ultra-Wide Slider */}
      <div className="relative w-full max-w-6xl mx-auto mt-16 px-4 sm:px-6 z-10 group">
        
        {/* Glow behind slider */}
        <div className="absolute inset-x-10 top-10 bottom-0 bg-accent/15 blur-[100px] -z-10 rounded-full transition-opacity duration-1000 group-hover:bg-accent/20"></div>

        {/* Cinematic Viewport Container */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden border border-border/50 shadow-2xl shadow-black/10 bg-surface-elevated">
          
          {/* Images with slow-pan effect */}
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide 
                  ? 'opacity-100 z-10' 
                  : 'opacity-0 z-0'
              }`}
            >
              <img 
                src={img} 
                alt={`Sachin R Workspace - Slide ${index + 1}`} 
                className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${
                  index === currentSlide ? 'scale-105' : 'scale-100'
                }`}
              />
              {/* Premium vignette overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.3)_100%)] mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent"></div>
            </div>
          ))}

          {/* Minimal Navigation Pills */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                  index === currentSlide 
                    ? 'w-8 bg-accent shadow-[0_0_10px_rgba(var(--accent-color),0.5)]' 
                    : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
          
          {/* Classic Floating Badge (Bottom Right) */}
          <div className="absolute bottom-6 right-6 bg-surface-elevated/80 backdrop-blur-md p-4 px-6 rounded-2xl border border-border/40 shadow-xl z-30 transform transition-transform duration-500 hover:-translate-y-1 hidden sm:block">
             <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
               <p className="font-display text-text-primary font-medium text-sm tracking-wide">
                 MERN Stack <span className="text-text-secondary">Specialist</span>
               </p>
             </div>
          </div>

        </div>
      </div>
      
    </section>
  );
}