/* eslint-disable no-unused-vars */
import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Clock, Star } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const stats = [
    { icon: Award, number: '150+', label: 'Projects Completed' },
    { icon: Users, number: '50+', label: 'Happy Clients' },
    { icon: Clock, number: '10+', label: 'Years Experience' },
    { icon: Star, number: '25+', label: 'Awards Won' }
  ]

  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Creative Director',
      image: 'https://plus.unsplash.com/premium_photo-1661722584980-bb5b6b93b018?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y3JlYXRpdmUlMjBkaXJlY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
      bio: 'With over 15 years of experience, Sarah leads our creative vision with passion and precision.'
    },
    {
      name: 'David Chen',
      role: 'Senior Designer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'David specializes in commercial spaces and brings innovative solutions to every project.'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Emma ensures every project runs smoothly from concept to completion with meticulous attention to detail.'
    }
  ]

  const timeline = [
    { year: '2014', event: 'Studio Founded', description: 'Started with a vision to create exceptional interior spaces' },
    { year: '2016', event: 'First Award', description: 'Won Best Residential Design at the National Interior Awards' },
    { year: '2018', event: 'Team Expansion', description: 'Grew to a team of 15 talented designers and craftspeople' },
    { year: '2020', event: 'International Recognition', description: 'Featured in Architectural Digest and Elle Decor' },
    { year: '2022', event: 'Sustainability Focus', description: 'Launched our eco-friendly design initiative' },
    { year: '2024', event: 'Digital Innovation', description: 'Integrated VR and AR technologies in our design process' }
  ]

  return (
    <section id="about" className="py-20 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="playfair text-4xl md:text-5xl font-bold text-[var(--charcoal)] mb-6">
            About Our Studio
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are a team of passionate designers dedicated to creating extraordinary spaces
            that inspire, function beautifully, and stand the test of time.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 luxury-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                className="playfair text-3xl font-bold text-[var(--charcoal)] mb-2"
              >
                {stat.number}
              </motion.h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="playfair text-3xl font-bold text-[var(--charcoal)] mb-6">
              Our Story
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in 2014, Luxe Studio began with a simple yet ambitious vision: to create
              interior spaces that not only look beautiful but also enhance the way people live
              and work. Our journey started in a small studio with big dreams and an unwavering
              commitment to excellence.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Today, we've grown into a renowned design firm known for our innovative approach,
              attention to detail, and ability to transform any space into something extraordinary.
              Our work has been featured in leading design publications and has earned numerous
              industry awards.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-gradient px-8 py-3 rounded-full text-white font-semibold hover:shadow-lg transition-shadow duration-300"
            >
              Learn More About Us
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Our Studio"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 luxury-gradient rounded-2xl opacity-20"></div>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-20"
        >
          <h3 className="playfair text-3xl font-bold text-[var(--charcoal)] text-center mb-12">
            Meet Our Team
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="text-center group"
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                  <div className="absolute inset-0 w-48 h-48 rounded-full mx-auto luxury-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <h4 className="playfair text-xl font-bold text-[var(--charcoal)] mb-2">
                  {member.name}
                </h4>
                <p className="text-[var(--warm-gold)] font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="playfair text-3xl font-bold text-[var(--charcoal)] text-center mb-12">
            Our Journey
          </h3>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full luxury-gradient rounded-full"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <h4 className="playfair text-xl font-bold text-[var(--charcoal)] mb-2">
                      {item.event}
                    </h4>
                    <p className="text-gray-600 mb-2">{item.description}</p>
                    <span className="text-[var(--warm-gold)] font-semibold">{item.year}</span>
                  </div>
                </div>

                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 luxury-gradient rounded-full border-4 border-white shadow-lg"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About