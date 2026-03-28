/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play } from 'lucide-react'
import ConsultationForm from './ConsultationForm'
import slide1 from '../assets/slide-1.avif'
import slide2 from '../assets/slide-2.avif'
import slide3 from '../assets/slide-3.avif'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [previousSlideIndex, setPreviousSlideIndex] = useState(0)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [showConsultationForm, setShowConsultationForm] = useState(false)

  const slides = [
    {
      id: 1,
      image: slide1,
      fallback: 'linear-gradient(135deg, #8B4513 0%, #D2691E 50%, #CD853F 100%)',
      title: 'Luxury Living Redefined',
      subtitle: 'Where sophistication meets comfort in perfect harmony',
      description: 'Transform your space into a masterpiece of design and functionality'
    },
    {
      id: 2,
      image: slide2,
      fallback: 'linear-gradient(135deg, #2C3E50 0%, #34495E 50%, #5D6D7E 100%)',
      title: 'Commercial Excellence',
      subtitle: 'Inspiring workspaces that drive success',
      description: 'Creating environments that enhance productivity and reflect your brand'
    },
    {
      id: 3,
      image: slide3,
      fallback: 'linear-gradient(135deg, #8E44AD 0%, #9B59B6 50%, #BB8FCE 100%)',
      title: 'Bespoke Interiors',
      subtitle: 'Tailored to your unique vision',
      description: 'Every detail crafted with precision and artistic excellence'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setImageLoaded(false)
      if (currentSlide === slides.length - 1) {
        setPreviousSlideIndex(slides.length - 1);
        setCurrentSlide(0);
      } else {
        setPreviousSlideIndex(currentSlide);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 9000) // slower transition
    return () => clearInterval(timer)
  }, [currentSlide, slides.length])


  // useEffect(() => {
  //   setImageLoaded(false)
  // }, [currentSlide])

  const nextSlide = () => {
    setImageLoaded(false)
    if (currentSlide === slides.length - 1) {
      setPreviousSlideIndex(slides.length - 1);
      setCurrentSlide(0);
    } else {
      setPreviousSlideIndex(currentSlide);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }
  }

  const prevSlide = () => {
    setImageLoaded(false)
    setPreviousSlideIndex(currentSlide)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section id="home" className="relative h-screen overflow-hidden">

      {/* Stable overlay, always present */}
      <div className="absolute inset-0 bg-black/70 z-1" />
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          {[previousSlideIndex, currentSlide].map((slideIdx, i) => {
            // Only show valid slides
            if (slideIdx < 0 || slideIdx >= slides.length) return null;
            const isCurrent = slideIdx === currentSlide;
            // On initial load, show first image instantly (no slide-in)
            const isInitial = previousSlideIndex === 0 && currentSlide === 0;
            return (
              <motion.div
                key={slideIdx + '-' + (isCurrent ? 'current' : 'prev')}
                initial={isInitial ? { x: 0, opacity: 1 } : { x: isCurrent ? '100%' : 0, opacity: 1 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: isCurrent ? '-100%' : 0, opacity: 1 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 w-full h-full"
                style={{ zIndex: isCurrent ? 2 : 1 }}
              >
                <img
                  src={slides[slideIdx].image}
                  alt={slides[slideIdx].title}
                  className="w-full h-full object-cover"
                  style={{ transform: 'translateZ(0)' }}
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => {
                    console.log('Image failed to load:', e.target.src)
                    setImageLoaded(true)
                    e.target.style.display = 'none'
                  }}
                />
                {!imageLoaded && (
                  <div
                    className="absolute inset-0 w-full h-full flex items-center justify-center"
                    style={{ background: slides[slideIdx].fallback }}
                  >
                    <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center">
        <div className={`max-w-4xl mx-auto px-4 text-white`}>
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.h1
              className="playfair text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              {slides[currentSlide].title}
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl mb-4 text-[var(--beige)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            <motion.p
              className="text-lg mb-8 max-w-2xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1 }}
            >
              {slides[currentSlide].description}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.3 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowConsultationForm(true)}
                className="luxury-gradient px-8 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
              >
                Book Consultation
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-8 py-4 border-2 border-white rounded-full font-semibold text-lg hover:bg-white hover:text-[var(--charcoal)] transition-all duration-300"
              >
                <Play size={20} />
                View Our Work
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {/* <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-[var(--warm-gold)] transition-colors duration-300"
      >
        <ChevronLeft size={48} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-[var(--warm-gold)] transition-colors duration-300"
      >
        <ChevronRight size={48} />
      </button> */}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setImageLoaded(false)
              setCurrentSlide(index)
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-[var(--warm-gold)] scale-125' : 'bg-white bg-opacity-50'
              }`}
          />
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 floating-animation">
        <div className="w-20 h-20 luxury-gradient rounded-full opacity-20"></div>
      </div>
      <div className="absolute bottom-40 left-20 floating-animation" style={{ animationDelay: '2s' }}>
        <div className="w-12 h-12 bg-[var(--warm-gold)] rounded-full opacity-30"></div>
      </div>

      {/* Consultation Form Modal */}
      <ConsultationForm
        isOpen={showConsultationForm}
        onClose={() => setShowConsultationForm(false)}
      />
    </section>
  )
}

export default Hero