/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Home, Building2, Briefcase, Palette } from 'lucide-react'
import ConsultationForm from './ConsultationForm'

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [showConsultationForm, setShowConsultationForm] = useState(false)

  const services = [
    {
      icon: Home,
      title: 'Residential Design',
      description: 'Transform your home into a luxurious sanctuary with our bespoke residential interior design services.',
      features: ['Custom Furniture', 'Space Planning', 'Color Consultation', 'Lighting Design'],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Building2,
      title: 'Commercial Spaces',
      description: 'Create inspiring work environments that enhance productivity and reflect your brand identity.',
      features: ['Office Design', 'Retail Spaces', 'Hospitality', 'Brand Integration'],
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Briefcase,
      title: 'Office Design',
      description: 'Modern office solutions that balance functionality with aesthetic appeal for maximum impact.',
      features: ['Workspace Planning', 'Ergonomic Solutions', 'Technology Integration', 'Wellness Design'],
      image: 'https://plus.unsplash.com/premium_photo-1661908983395-2482128f7905?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8b2ZmaWNlJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500'
    },
    {
      icon: Palette,
      title: 'Custom Design',
      description: 'Unique, tailored solutions that bring your vision to life with unparalleled attention to detail.',
      features: ['Concept Development', 'Material Selection', 'Artisan Craftsmanship', 'Project Management'],
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="services" className="py-20 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="playfair text-4xl md:text-5xl font-bold text-[var(--charcoal)] mb-6">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive interior design services tailored to create spaces that inspire,
            function beautifully, and reflect your unique style and needs.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 bg-white"
            >
              {/* Decorative Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--warm-gold)] via-[var(--warm-bronze)] to-[var(--taupe)] p-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-full h-full bg-white rounded-3xl"></div>
              </div>

              <div className="relative h-96 overflow-hidden rounded-3xl">
                {/* Background Image */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay - Always Present */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Decorative Elements */}
                <div className="absolute top-6 right-6 w-16 h-16 border border-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45"></div>
                <div className="absolute top-4 right-4 w-8 h-8 luxury-gradient rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200"></div>

                {/* Icon Container */}
                <div className="absolute top-8 left-8 z-20">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                  >
                    <div className="w-16 h-16 luxury-gradient rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    {/* Icon Glow Effect */}
                    <div className="absolute inset-0 w-16 h-16 luxury-gradient rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                  </motion.div>
                </div>

                {/* Content Container */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-20">
                  {/* Title */}
                  <motion.h3
                    className="playfair text-3xl font-bold mb-4 group-hover:text-[var(--warm-gold)] transition-colors duration-300"
                    whileHover={{ scale: 1.02 }}
                  >
                    {service.title}
                  </motion.h3>

                  {/* Description */}
                  <p className="text-gray-200 mb-6 leading-relaxed text-base opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                    {service.description}
                  </p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center text-sm text-gray-300 group-hover:text-white transition-colors duration-300"
                      >
                        <div className="w-2 h-2 luxury-gradient rounded-full mr-3 flex-shrink-0" />
                        <span className="font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="luxury-gradient px-8 py-3 rounded-full text-sm font-semibold hover:shadow-xl transition-all duration-300 relative overflow-hidden group/btn"
                  >
                    <span className="relative z-10">Learn More</span>
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                  </motion.button>
                </div>

                {/* Premium Badge */}
                <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                    <span className="text-white text-xs font-semibold tracking-wide">PREMIUM</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}

          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowConsultationForm(true)}
            className="luxury-gradient px-10 py-4 rounded-full text-lg font-semibold text-white shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Schedule a Consultation
          </motion.button>
        </motion.div>
      </div>
      {/* Consultation Form Modal */}
      <ConsultationForm
        isOpen={showConsultationForm}
        onClose={() => setShowConsultationForm(false)}
      />
    </section>
  )
}

export default Services