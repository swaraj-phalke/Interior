import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasUserInteracted, setHasUserInteracted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    projectTypeOther: '',
    budget: '',
    budgetOther: '',
    timeline: '',
    timelineOther: '',
    message: ''
  })

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      info: 'hello@luxestudio.com',
      description: 'Send us an email anytime'
    },
    {
      icon: Phone,
      title: 'Call Us',
      info: '+1 (555) 123-4567',
      description: 'Mon-Fri from 9am to 6pm'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      info: '123 Design Street, NYC',
      description: 'Our beautiful showroom'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      info: 'Mon-Fri: 9AM-6PM',
      description: 'Weekend by appointment'
    }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    e.stopPropagation()

    // Only allow submission if user has interacted with the form
    if (!hasUserInteracted) {
      console.log('Form submission blocked - no user interaction detected')
      return
    }

    // Prevent multiple submissions
    if (isSubmitting || isSubmitted) return

    // Validate required fields
    if (!formData.name || !formData.email || !formData.projectType) {
      alert('Please fill in all required fields')
      return
    }

    console.log('Form submitted with data:', formData)
    setIsSubmitting(true)

    // Simulate form submission with loading state
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="playfair text-4xl md:text-5xl font-bold text-[var(--charcoal)] mb-6">
            Let's Create Something Beautiful
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to transform your space? Get in touch with us to discuss your project
            and discover how we can bring your vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="playfair text-2xl font-bold text-[var(--charcoal)] mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300"
                >
                  <div className="w-12 h-12 luxury-gradient rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--charcoal)] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[var(--warm-gold)] font-medium mb-1">
                      {item.info}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative h-64 bg-gray-200 rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Office Location"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 luxury-gradient opacity-20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white bg-opacity-90 p-4 rounded-xl text-center">
                  <MapPin className="w-8 h-8 text-[var(--warm-gold)] mx-auto mb-2" />
                  <p className="font-semibold text-[var(--charcoal)]">Visit Our Showroom</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Multi-step Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[var(--cream)] p-8 rounded-2xl shadow-lg"
          >
            {!isSubmitted ? (
              <>
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    {[1, 2, 3].map((step) => (
                      <div
                        key={step}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${step <= currentStep
                          ? 'luxury-gradient text-white'
                          : 'bg-gray-200 text-gray-500'
                          }`}
                      >
                        {step}
                      </div>
                    ))}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: '33%' }}
                      animate={{ width: `${(currentStep / 3) * 100}%` }}
                      className="luxury-gradient h-2 rounded-full transition-all duration-500"
                    />
                  </div>
                </div>

                <form
                  key={`contact-form-${currentStep}`}
                  onSubmit={handleSubmit}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && currentStep === 3 && !hasUserInteracted) {
                      e.preventDefault()
                    }
                  }}
                >
                  <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        variants={stepVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                      >
                        <h4 className="playfair text-xl font-bold text-[var(--charcoal)] mb-6">
                          Tell us about yourself
                        </h4>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                              placeholder="Your full name"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                              placeholder="your@email.com"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                              placeholder="+1 (555) 123-4567"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        variants={stepVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                      >
                        <h4 className="playfair text-xl font-bold text-[var(--charcoal)] mb-6">
                          Project Details
                        </h4>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Project Type *
                            </label>
                            <select
                              name="projectType"
                              value={formData.projectType}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                            >
                              <option value="">Select project type</option>
                              <option value="residential">Residential</option>
                              <option value="commercial">Commercial</option>
                              <option value="office">Office</option>
                              <option value="hospitality">Hospitality</option>
                              <option value="custom">Custom Design</option>
                              <option value="other">Other</option>
                            </select>
                            <AnimatePresence>
                              {formData.projectType === 'other' && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="mt-3"
                                >
                                  <input
                                    type="text"
                                    name="projectTypeOther"
                                    value={formData.projectTypeOther}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                                    placeholder="Please specify your project type"
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Budget Range
                            </label>
                            <select
                              name="budget"
                              value={formData.budget}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                            >
                              <option value="">Select budget range</option>
                              <option value="under-50k">Under $50,000</option>
                              <option value="50k-100k">$50,000 - $100,000</option>
                              <option value="100k-250k">$100,000 - $250,000</option>
                              <option value="250k-500k">$250,000 - $500,000</option>
                              <option value="over-500k">Over $500,000</option>
                              <option value="other">Other</option>
                            </select>
                            <AnimatePresence>
                              {formData.budget === 'other' && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="mt-3"
                                >
                                  <input
                                    type="text"
                                    name="budgetOther"
                                    value={formData.budgetOther}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                                    placeholder="Please specify your budget range"
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Timeline
                            </label>
                            <select
                              name="timeline"
                              value={formData.timeline}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                            >
                              <option value="">Select timeline</option>
                              <option value="asap">ASAP</option>
                              <option value="1-3-months">1-3 months</option>
                              <option value="3-6-months">3-6 months</option>
                              <option value="6-12-months">6-12 months</option>
                              <option value="flexible">Flexible</option>
                              <option value="other">Other</option>
                            </select>
                            <AnimatePresence>
                              {formData.timeline === 'other' && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="mt-3"
                                >
                                  <input
                                    type="text"
                                    name="timelineOther"
                                    value={formData.timelineOther}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                                    placeholder="Please specify your timeline"
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div
                        key="step3"
                        variants={stepVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                      >
                        <h4 className="playfair text-xl font-bold text-[var(--charcoal)] mb-6">
                          Tell us about your vision
                        </h4>

                        <div>
                          <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                            Project Description
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            rows={6}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300 resize-none"
                            placeholder="Tell us about your project, style preferences, specific requirements, or any questions you have..."
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="flex justify-between mt-8">
                    <motion.button
                      type="button"
                      onClick={handlePrev}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${currentStep === 1
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-[var(--charcoal)] hover:bg-gray-300'
                        }`}
                      disabled={currentStep === 1}
                    >
                      Previous
                    </motion.button>

                    {currentStep < 3 ? (
                      <motion.button
                        type="button"
                        onClick={handleNext}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="luxury-gradient px-6 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-shadow duration-300"
                      >
                        Next Step
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setHasUserInteracted(true)}
                        disabled={!formData.name || !formData.email || !formData.projectType || isSubmitting}
                        className={`px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center gap-2 ${!formData.name || !formData.email || !formData.projectType || isSubmitting
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'luxury-gradient text-white'
                          }`}
                      >
                        <Send size={18} />
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </motion.button>
                    )}
                  </div>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 luxury-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h4 className="playfair text-2xl font-bold text-[var(--charcoal)] mb-4">
                  Thank You!
                </h4>
                <p className="text-gray-600 mb-6">
                  Your message has been sent successfully. We'll get back to you within 24 hours
                  to discuss your project in detail.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setIsSubmitted(false)
                    setIsSubmitting(false)
                    setCurrentStep(1)
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      projectType: '',
                      projectTypeOther: '',
                      budget: '',
                      budgetOther: '',
                      timeline: '',
                      timelineOther: '',
                      message: ''
                    })
                  }}
                  className="luxury-gradient px-6 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-shadow duration-300"
                >
                  Send Another Message
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact