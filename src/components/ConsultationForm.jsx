import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, User, Mail, Phone, Home, CheckCircle, ArrowRight, MessageCircle, Send } from 'lucide-react'

const ConsultationForm = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasUserInteracted, setHasUserInteracted] = useState(false)
  const [showOwnerModal, setShowOwnerModal] = useState(false)
  const [ownerFormData, setOwnerFormData] = useState({
    name: '',
    phone: '',
    message: ''
  })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    projectTypeOther: '',
    propertyType: '',
    propertyTypeOther: '',
    budget: '',
    budgetOther: '',
    timeline: '',
    timelineOther: '',
    preferredDate: '',
    preferredTime: '',
    preferredTimeOther: '',
    consultationType: 'in-person',
    address: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleOwnerInputChange = (e) => {
    setOwnerFormData({
      ...ownerFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleOwnerSubmit = (e) => {
    e.preventDefault()
    console.log('Owner contact form submitted:', ownerFormData)
    // Simulate submission
    setTimeout(() => {
      setOwnerFormData({ name: '', phone: '', message: '' })
      setShowOwnerModal(false)
      alert('Message sent! We\'ll contact you shortly.')
    }, 1000)
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi, I'd like to discuss my project directly.")
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank')
  }

  const handleNext = () => {
    if (currentStep < 4) {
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
      console.log('Consultation form submission blocked - no user interaction detected')
      return
    }
    
    // Prevent multiple submissions
    if (isSubmitting || isSubmitted) return
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.projectType) {
      alert('Please fill in all required fields')
      return
    }
    
    console.log('Consultation form submitted with data:', formData)
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  const resetForm = () => {
    setIsSubmitted(false)
    setIsSubmitting(false)
    setHasUserInteracted(false)
    setCurrentStep(1)
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: '',
      projectTypeOther: '',
      propertyType: '',
      propertyTypeOther: '',
      budget: '',
      budgetOther: '',
      timeline: '',
      timelineOther: '',
      preferredDate: '',
      preferredTime: '',
      preferredTimeOther: '',
      consultationType: 'in-person',
      address: '',
      message: ''
    })
  }

  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="playfair text-2xl font-bold text-[var(--charcoal)]">
                Book Your Consultation
              </h2>
              <p className="text-gray-600 mt-1">
                Let's discuss your dream project
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-6">
          {!isSubmitted ? (
            <>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div key={step} className="flex items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
                          step <= currentStep
                            ? 'luxury-gradient text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {step}
                      </div>
                      {step < 4 && (
                        <div className={`w-12 h-1 mx-2 rounded ${
                          step < currentStep ? 'bg-[var(--warm-gold)]' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="text-center text-sm text-gray-600">
                  Step {currentStep} of 4
                </div>
              </div>

              <form 
                key={`consultation-form-${currentStep}`} 
                onSubmit={handleSubmit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && currentStep === 4 && !hasUserInteracted) {
                    e.preventDefault()
                  }
                }}
              >
                <AnimatePresence mode="wait">
                  {/* Step 1: Personal Information */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center mb-6">
                        <User className="w-6 h-6 text-[var(--warm-gold)] mr-3" />
                        <h3 className="playfair text-xl font-bold text-[var(--charcoal)]">
                          Personal Information
                        </h3>
                      </div>
                      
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
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                              placeholder="+1 (555) 123-4567"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Project Details */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center mb-6">
                        <Home className="w-6 h-6 text-[var(--warm-gold)] mr-3" />
                        <h3 className="playfair text-xl font-bold text-[var(--charcoal)]">
                          Project Details
                        </h3>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                              <option value="residential">Residential Design</option>
                              <option value="commercial">Commercial Space</option>
                              <option value="office">Office Design</option>
                              <option value="hospitality">Hospitality</option>
                              <option value="renovation">Renovation</option>
                              <option value="new-construction">New Construction</option>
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
                              Property Type
                            </label>
                            <select
                              name="propertyType"
                              value={formData.propertyType}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                            >
                              <option value="">Select property type</option>
                              <option value="apartment">Apartment</option>
                              <option value="house">House</option>
                              <option value="condo">Condo</option>
                              <option value="penthouse">Penthouse</option>
                              <option value="office">Office Building</option>
                              <option value="retail">Retail Space</option>
                              <option value="restaurant">Restaurant</option>
                              <option value="hotel">Hotel</option>
                              <option value="other">Other</option>
                            </select>
                            <AnimatePresence>
                              {formData.propertyType === 'other' && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="mt-3"
                                >
                                  <input
                                    type="text"
                                    name="propertyTypeOther"
                                    value={formData.propertyTypeOther}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                                    placeholder="Please specify your property type"
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                              <option value="under-25k">Under $25,000</option>
                              <option value="25k-50k">$25,000 - $50,000</option>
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
                              <option value="over-1-year">Over 1 year</option>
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
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Consultation Preferences */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center mb-6">
                        <Calendar className="w-6 h-6 text-[var(--warm-gold)] mr-3" />
                        <h3 className="playfair text-xl font-bold text-[var(--charcoal)]">
                          Consultation Preferences
                        </h3>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-[var(--charcoal)] mb-3">
                            Consultation Type *
                          </label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <label className="flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-[var(--warm-gold)] transition-colors">
                              <input
                                type="radio"
                                name="consultationType"
                                value="in-person"
                                checked={formData.consultationType === 'in-person'}
                                onChange={handleInputChange}
                                className="sr-only"
                              />
                              <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                                formData.consultationType === 'in-person' 
                                  ? 'border-[var(--warm-gold)] bg-[var(--warm-gold)]' 
                                  : 'border-gray-300'
                              }`}>
                                {formData.consultationType === 'in-person' && (
                                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                                )}
                              </div>
                              <div>
                                <p className="font-semibold">In-Person Visit</p>
                                <p className="text-sm text-gray-600">We visit your space</p>
                              </div>
                            </label>
                            
                            <label className="flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-[var(--warm-gold)] transition-colors">
                              <input
                                type="radio"
                                name="consultationType"
                                value="virtual"
                                checked={formData.consultationType === 'virtual'}
                                onChange={handleInputChange}
                                className="sr-only"
                              />
                              <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                                formData.consultationType === 'virtual' 
                                  ? 'border-[var(--warm-gold)] bg-[var(--warm-gold)]' 
                                  : 'border-gray-300'
                              }`}>
                                {formData.consultationType === 'virtual' && (
                                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                                )}
                              </div>
                              <div>
                                <p className="font-semibold">Virtual Meeting</p>
                                <p className="text-sm text-gray-600">Video call consultation</p>
                              </div>
                            </label>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Preferred Date
                            </label>
                            <input
                              type="date"
                              name="preferredDate"
                              value={formData.preferredDate}
                              onChange={handleInputChange}
                              min={new Date().toISOString().split('T')[0]}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Preferred Time
                            </label>
                            <select
                              name="preferredTime"
                              value={formData.preferredTime}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                            >
                              <option value="">Select time</option>
                              <option value="9am">9:00 AM</option>
                              <option value="10am">10:00 AM</option>
                              <option value="11am">11:00 AM</option>
                              <option value="12pm">12:00 PM</option>
                              <option value="1pm">1:00 PM</option>
                              <option value="2pm">2:00 PM</option>
                              <option value="3pm">3:00 PM</option>
                              <option value="4pm">4:00 PM</option>
                              <option value="5pm">5:00 PM</option>
                              <option value="other">Other</option>
                            </select>
                            <AnimatePresence>
                              {formData.preferredTime === 'other' && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="mt-3"
                                >
                                  <input
                                    type="text"
                                    name="preferredTimeOther"
                                    value={formData.preferredTimeOther}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                                    placeholder="Please specify your preferred time"
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                        
                        {formData.consultationType === 'in-person' && (
                          <div>
                            <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                              Property Address
                            </label>
                            <textarea
                              name="address"
                              value={formData.address}
                              onChange={handleInputChange}
                              rows={3}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300 resize-none"
                              placeholder="Enter the full address where the consultation will take place"
                            />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Additional Information */}
                  {currentStep === 4 && (
                    <motion.div
                      key="step4"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center mb-6">
                        <Mail className="w-6 h-6 text-[var(--warm-gold)] mr-3" />
                        <h3 className="playfair text-xl font-bold text-[var(--charcoal)]">
                          Tell Us More
                        </h3>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                          Project Description & Special Requirements
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={6}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300 resize-none"
                          placeholder="Tell us about your vision, style preferences, specific requirements, inspiration, or any questions you have. The more details you provide, the better we can prepare for our consultation."
                        />
                      </div>
                      
                      <div className="mt-6 p-4 bg-[var(--cream)] rounded-xl">
                        <h4 className="font-semibold text-[var(--charcoal)] mb-2">What to Expect:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Detailed discussion of your project goals and vision</li>
                          <li>• Professional assessment of your space and requirements</li>
                          <li>• Initial design concepts and recommendations</li>
                          <li>• Timeline and budget discussion</li>
                          <li>• Next steps and project proposal</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <motion.button
                    type="button"
                    onClick={handlePrev}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      currentStep === 1
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-[var(--charcoal)] hover:bg-gray-300'
                    }`}
                    disabled={currentStep === 1}
                  >
                    Previous
                  </motion.button>

                  {currentStep < 4 ? (
                    <motion.button
                      type="button"
                      onClick={handleNext}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="luxury-gradient px-6 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-shadow duration-300 flex items-center gap-2"
                    >
                      Next Step
                      <ArrowRight size={18} />
                    </motion.button>
                  ) : (
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setHasUserInteracted(true)}
                      disabled={!formData.name || !formData.email || !formData.phone || !formData.projectType || isSubmitting}
                      className={`px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-shadow duration-300 flex items-center gap-2 ${
                        !formData.name || !formData.email || !formData.phone || !formData.projectType || isSubmitting
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'luxury-gradient text-white'
                      }`}
                    >
                      <Calendar size={18} />
                      {isSubmitting ? 'Booking...' : 'Book Consultation'}
                    </motion.button>
                  )}
                </div>
              </form>

              {/* Talk Directly with Owner Section */}
              <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                <p className="text-gray-600 mb-4">
                  Didn't find what you were looking for?
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowOwnerModal(true)}
                    className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-[var(--warm-gold)] text-[var(--warm-gold)] rounded-xl font-semibold hover:bg-[var(--warm-gold)] hover:text-white transition-all duration-300"
                  >
                    <User size={18} />
                    Talk Directly with Owner
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={openWhatsApp}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-all duration-300"
                  >
                    <MessageCircle size={18} />
                    Chat on WhatsApp
                  </motion.button>
                </div>
              </div>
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
              <h3 className="playfair text-2xl font-bold text-[var(--charcoal)] mb-4">
                Consultation Booked!
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Thank you for booking your consultation with us. We'll contact you within 24 hours 
                to confirm your appointment and provide additional details.
              </p>
              <div className="space-y-3 mb-6">
                <p className="text-sm text-gray-500">
                  <strong>Confirmation details will be sent to:</strong>
                </p>
                <p className="font-semibold text-[var(--charcoal)]">{formData.email}</p>
                <p className="font-semibold text-[var(--charcoal)]">{formData.phone}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  resetForm()
                  onClose()
                }}
                className="luxury-gradient px-6 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-shadow duration-300"
              >
                Close
              </motion.button>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Owner Contact Modal */}
      <AnimatePresence>
        {showOwnerModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-black bg-opacity-90 flex items-center justify-center p-4"
            onClick={() => setShowOwnerModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="playfair text-xl font-bold text-[var(--charcoal)]">
                    Talk Directly with Owner
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Get personalized assistance for your project
                  </p>
                </div>
                <button
                  onClick={() => setShowOwnerModal(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleOwnerSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={ownerFormData.name}
                    onChange={handleOwnerInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={ownerFormData.phone}
                    onChange={handleOwnerInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--charcoal)] mb-2">
                    Short Message *
                  </label>
                  <textarea
                    name="message"
                    value={ownerFormData.message}
                    onChange={handleOwnerInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--warm-gold)] focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Briefly describe your project or question..."
                  />
                </div>

                <div className="bg-[var(--cream)] p-4 rounded-xl">
                  <p className="text-sm text-gray-600">
                    <strong>Response Time:</strong> We typically respond within 2-4 hours during business hours.
                  </p>
                </div>

                <div className="flex gap-3 pt-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowOwnerModal(false)}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
                  >
                    Cancel
                  </motion.button>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={!ownerFormData.name || !ownerFormData.phone || !ownerFormData.message}
                    className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      !ownerFormData.name || !ownerFormData.phone || !ownerFormData.message
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'luxury-gradient text-white hover:shadow-lg'
                    }`}
                  >
                    <Send size={16} />
                    Send Message
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default ConsultationForm