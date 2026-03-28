import React from 'react'
import { motion } from 'framer-motion'
import { X, Calendar, MapPin, Users, Award, ArrowLeft, ArrowRight } from 'lucide-react'

const ProjectDetail = ({ project, onClose }) => {
    if (!project) return null

    const projectImages = [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]

    const projectDetails = {
        client: 'Luxury Residences Inc.',
        duration: '8 months',
        team: '12 specialists',
        budget: '$500,000+',
        location: 'Manhattan, New York',
        completion: project.year,
        awards: ['Best Interior Design 2024', 'Luxury Living Award'],
        challenges: [
            'Maximizing natural light in a compact space',
            'Integrating smart home technology seamlessly',
            'Creating storage solutions without compromising aesthetics',
            'Balancing modern design with classic elegance'
        ],
        solutions: [
            'Custom-designed floor-to-ceiling windows with automated blinds',
            'Hidden smart panels integrated into wall designs',
            'Built-in furniture with concealed storage compartments',
            'Carefully curated mix of contemporary and vintage pieces'
        ],
        materials: [
            'Italian Carrara marble',
            'Reclaimed oak flooring',
            'Brushed brass fixtures',
            'Custom silk wallcoverings',
            'Handcrafted ceramic tiles'
        ]
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black bg-opacity-90 overflow-y-auto"
            onClick={onClose}
        >
            <div className="min-h-screen py-8 px-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="max-w-6xl mx-auto bg-white rounded-2xl overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="relative">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-96 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70 transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="absolute bottom-6 left-6 text-white">
                            <span className="luxury-gradient text-white px-4 py-2 rounded-full text-sm font-semibold">
                                {project.category}
                            </span>
                            <h1 className="playfair text-4xl font-bold mt-4 mb-2">
                                {project.title}
                            </h1>
                            <p className="text-lg opacity-90">
                                {project.description}
                            </p>
                        </div>
                    </div>

                    <div className="p-8">
                        {/* Project Overview */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                            <div className="lg:col-span-2">
                                <h2 className="playfair text-2xl font-bold text-[var(--charcoal)] mb-4">
                                    Project Overview
                                </h2>
                                <p className="text-gray-600 leading-relaxed mb-6">
                                    {project.details} This exceptional project showcases our commitment to creating
                                    spaces that seamlessly blend luxury with functionality. Every element was carefully
                                    considered to reflect the client's lifestyle while maintaining the highest standards
                                    of design excellence.
                                </p>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="flex items-center space-x-3">
                                        <Calendar className="w-5 h-5 text-[var(--warm-gold)]" />
                                        <div>
                                            <p className="text-sm text-gray-500">Duration</p>
                                            <p className="font-semibold">{projectDetails.duration}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="w-5 h-5 text-[var(--warm-gold)]" />
                                        <div>
                                            <p className="text-sm text-gray-500">Location</p>
                                            <p className="font-semibold">{projectDetails.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Users className="w-5 h-5 text-[var(--warm-gold)]" />
                                        <div>
                                            <p className="text-sm text-gray-500">Team Size</p>
                                            <p className="font-semibold">{projectDetails.team}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Award className="w-5 h-5 text-[var(--warm-gold)]" />
                                        <div>
                                            <p className="text-sm text-gray-500">Budget</p>
                                            <p className="font-semibold">{projectDetails.budget}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[var(--cream)] p-6 rounded-xl">
                                <h3 className="playfair text-xl font-bold text-[var(--charcoal)] mb-4">
                                    Project Details
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Client</p>
                                        <p className="font-semibold">{projectDetails.client}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Area</p>
                                        <p className="font-semibold">{project.area}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Completion</p>
                                        <p className="font-semibold">{projectDetails.completion}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Awards</p>
                                        {projectDetails.awards.map((award, index) => (
                                            <p key={index} className="text-sm font-medium text-[var(--warm-gold)]">
                                                • {award}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Image Gallery */}
                        <div className="mb-12">
                            <h2 className="playfair text-2xl font-bold text-[var(--charcoal)] mb-6">
                                Project Gallery
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {projectImages.map((image, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.05 }}
                                        className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                                    >
                                        <img
                                            src={image}
                                            alt={`${project.title} - Image ${index + 1}`}
                                            className="w-full h-64 object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300" />
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Challenges & Solutions */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                            <div>
                                <h3 className="playfair text-xl font-bold text-[var(--charcoal)] mb-4">
                                    Design Challenges
                                </h3>
                                <div className="space-y-3">
                                    {projectDetails.challenges.map((challenge, index) => (
                                        <div key={index} className="flex items-start space-x-3">
                                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                                            <p className="text-gray-600">{challenge}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="playfair text-xl font-bold text-[var(--charcoal)] mb-4">
                                    Our Solutions
                                </h3>
                                <div className="space-y-3">
                                    {projectDetails.solutions.map((solution, index) => (
                                        <div key={index} className="flex items-start space-x-3">
                                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                                            <p className="text-gray-600">{solution}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Materials Used */}
                        <div className="mb-12">
                            <h3 className="playfair text-xl font-bold text-[var(--charcoal)] mb-4">
                                Premium Materials
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {projectDetails.materials.map((material, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-[var(--taupe)] text-[var(--charcoal)] rounded-full text-sm font-medium"
                                    >
                                        {material}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Call to Action */}
                        <div className="text-center bg-[var(--cream)] p-8 rounded-xl">
                            <h3 className="playfair text-2xl font-bold text-[var(--charcoal)] mb-4">
                                Inspired by This Project?
                            </h3>
                            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                                Let's discuss how we can create something equally stunning for your space.
                                Our team is ready to bring your vision to life with the same attention to detail and luxury.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="luxury-gradient px-8 py-3 rounded-full text-white font-semibold hover:shadow-lg transition-shadow duration-300"
                                >
                                    Start Your Project
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="border-2 border-[var(--warm-gold)] text-[var(--warm-gold)] px-8 py-3 rounded-full font-semibold hover:bg-[var(--warm-gold)] hover:text-white transition-all duration-300"
                                >
                                    View Similar Projects
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default ProjectDetail