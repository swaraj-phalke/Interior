import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = {
    services: [
      'Residential Design',
      'Commercial Spaces',
      'Office Design',
      'Custom Solutions',
      'Consultation'
    ],
    company: [
      'About Us',
      'Our Team',
      'Portfolio',
      'Awards',
      'Careers'
    ],
    resources: [
      'Design Blog',
      'Style Guide',
      'Inspiration',
      'Case Studies',
      'FAQ'
    ]
  }

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ]

  return (
    <footer className="bg-[var(--charcoal)] text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 luxury-gradient rounded-full opacity-10 -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 luxury-gradient rounded-full opacity-5 translate-x-48 translate-y-48"></div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <h3 className="playfair text-2xl font-bold mb-6 text-[var(--warm-gold)]">
                Luxe Studio
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Creating extraordinary interior spaces that inspire, function beautifully, 
                and stand the test of time. Your vision, our expertise.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[var(--warm-gold)]" />
                  <span className="text-gray-300">hello@luxestudio.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[var(--warm-gold)]" />
                  <span className="text-gray-300">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-[var(--warm-gold)]" />
                  <span className="text-gray-300">123 Design Street, NYC</span>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="playfair text-lg font-semibold mb-6 text-white">
                Services
              </h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: 'var(--warm-gold)' }}
                      className="text-gray-300 hover:text-[var(--warm-gold)] transition-colors duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="playfair text-lg font-semibold mb-6 text-white">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: 'var(--warm-gold)' }}
                      className="text-gray-300 hover:text-[var(--warm-gold)] transition-colors duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="playfair text-lg font-semibold mb-6 text-white">
                Resources
              </h4>
              <ul className="space-y-3 mb-6">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: 'var(--warm-gold)' }}
                      className="text-gray-300 hover:text-[var(--warm-gold)] transition-colors duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>

              {/* Newsletter */}
              <div>
                <h5 className="font-semibold mb-3 text-white">Stay Updated</h5>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[var(--warm-gold)] text-white placeholder-gray-400"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="luxury-gradient px-4 py-2 rounded-r-lg hover:shadow-lg transition-shadow duration-300"
                  >
                    <Mail className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Social Media & Back to Top */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col md:flex-row justify-between items-center pt-12 mt-12 border-t border-gray-700"
          >
            <div className="flex items-center space-x-6 mb-6 md:mb-0">
              <span className="text-gray-300">Follow us:</span>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-[var(--warm-gold)] transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 luxury-gradient px-6 py-3 rounded-full text-white font-semibold hover:shadow-lg transition-shadow duration-300"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Back to Top</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
              <p>&copy; 2024 Luxe Studio. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <motion.a
                  href="#"
                  whileHover={{ color: 'var(--warm-gold)' }}
                  className="hover:text-[var(--warm-gold)] transition-colors duration-300"
                >
                  Privacy Policy
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ color: 'var(--warm-gold)' }}
                  className="hover:text-[var(--warm-gold)] transition-colors duration-300"
                >
                  Terms of Service
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ color: 'var(--warm-gold)' }}
                  className="hover:text-[var(--warm-gold)] transition-colors duration-300"
                >
                  Cookie Policy
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer