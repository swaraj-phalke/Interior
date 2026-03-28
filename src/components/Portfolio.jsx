/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { X, ExternalLink, Eye } from 'lucide-react'
import ProjectDetail from './ProjectDetail'

const Portfolio = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [showProjectDetail, setShowProjectDetail] = useState(false)

  const categories = ['All', 'Residential', 'Commercial', 'Office', 'Hospitality']

  const projects = [
    {
      id: 1,
      title: 'Modern Penthouse',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'A luxurious penthouse featuring contemporary design with panoramic city views.',
      details: 'This stunning penthouse combines modern aesthetics with comfort, featuring custom furniture, premium materials, and smart home technology.',
      year: '2024',
      area: '3,500 sq ft'
    },
    {
      id: 2,
      title: 'Corporate Headquarters',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Sophisticated office space designed to inspire creativity and collaboration.',
      details: 'A modern corporate environment that balances productivity with employee wellbeing, featuring flexible workspaces and biophilic design elements.',
      year: '2024',
      area: '15,000 sq ft'
    },
    {
      id: 3,
      title: 'Luxury Villa',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Elegant villa design blending classical architecture with modern amenities.',
      details: 'This magnificent villa showcases timeless elegance with contemporary functionality, featuring bespoke furnishings and artisanal details.',
      year: '2023',
      area: '8,000 sq ft'
    },
    {
      id: 4,
      title: 'Tech Startup Office',
      category: 'Office',
      image: 'https://plus.unsplash.com/premium_photo-1661963888907-3c3ac294c3fd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGVjaCUyMHN0YXJ0dXAlMjBvZmZpY2UlMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
      description: 'Dynamic workspace designed for innovation and team collaboration.',
      details: 'An energetic office environment that fosters creativity and innovation, with flexible spaces and cutting-edge technology integration.',
      year: '2024',
      area: '5,000 sq ft'
    },
    {
      id: 5,
      title: 'Boutique Hotel',
      category: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Intimate hotel design creating memorable guest experiences.',
      details: 'A boutique hotel that combines luxury with local culture, featuring custom artwork and locally sourced materials.',
      year: '2023',
      area: '12,000 sq ft'
    },
    {
      id: 6,
      title: 'Executive Office',
      category: 'Office',
      image: 'https://plus.unsplash.com/premium_photo-1661957292212-3dfdc45303ea?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZXhlY3V0aXZlJTIwb2ZmaWNlJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
      description: 'Prestigious executive office reflecting leadership and success.',
      details: 'An executive suite that embodies sophistication and authority, with premium materials and thoughtful spatial planning.',
      year: '2024',
      area: '2,000 sq ft'
    }
  ]

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="playfair text-4xl md:text-5xl font-bold text-[var(--charcoal)] mb-6">
            Our Portfolio
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Discover our collection of award-winning projects that showcase our commitment
            to excellence in design and craftsmanship.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${selectedCategory === category
                  ? 'luxury-gradient text-white shadow-lg'
                  : 'bg-gray-100 text-[var(--charcoal)] hover:bg-gray-200'
                  }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-70 transition-opacity duration-300 z-10" />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <div className="flex space-x-4">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-12 h-12 luxury-gradient rounded-full flex items-center justify-center "
                      >
                        <Eye className="w-6 h-6 text-white" />
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center  backdrop-blur-sm"
                      >
                        <ExternalLink className="w-6 h-6 text-black" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
                    <div className="flex items-center justify-between mb-2 ">
                      <span className="text-sm luxury-gradient px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                      <span className="text-sm text-gray-300">{project.year}</span>
                    </div>
                    <h3 className="playfair text-xl font-bold mb-2 group-hover:text-[var(--warm-gold)] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-200 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-90"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 ml-10 z-10 w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70 transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-80 lg:h-96">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="luxury-gradient text-white px-3 py-1 rounded-full text-sm">
                        {selectedProject.category}
                      </span>
                      <span className="text-gray-500">{selectedProject.year}</span>
                    </div>

                    <h3 className="playfair text-3xl font-bold text-[var(--charcoal)] mb-4">
                      {selectedProject.title}
                    </h3>

                    <p className="text-gray-600 mb-6">
                      {selectedProject.details}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <span className="text-sm text-gray-500">Year</span>
                        <p className="font-semibold">{selectedProject.year}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Area</span>
                        <p className="font-semibold">{selectedProject.area}</p>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowProjectDetail(true)}
                      className="luxury-gradient px-6 py-3 rounded-full text-white font-semibold hover:shadow-lg transition-shadow duration-300"
                    >
                      View Full Project
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {showProjectDetail && selectedProject && (
            <ProjectDetail
              project={selectedProject}
              onClose={() => setShowProjectDetail(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Portfolio