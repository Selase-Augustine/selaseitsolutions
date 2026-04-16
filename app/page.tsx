import Link from 'next/link'
import { FiArrowRight, FiCheckCircle, FiMonitor, FiCode, FiPalette, FiTool, FiStar, FiUsers } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { TestimonialCard } from '@/components/TestimonialCard'

const services = [
  {
    icon: FiMonitor,
    title: 'IT Support & Solutions',
    description: 'Laptop/Desktop repairs, System setup, Troubleshooting, Network setup - keeping your business running smoothly.',
    href: '/services',
  },
  {
    icon: FiCode,
    title: 'Web Development',
    description: 'Business websites, Church systems, Landing pages - custom digital solutions that convert visitors to customers.',
    href: '/services',
  },
  {
    icon: FiPalette,
    title: 'Graphic Design',
    description: 'Flyers, Social media posts, Branding - professional designs that make your business stand out.',
    href: '/services',
  },
  {
    icon: FiTool,
    title: 'CAD Design',
    description: 'Furniture design, Technical drawings - precision CAD services for manufacturing and construction.',
    href: '/services',
  },
]

const stats = [
  { number: '50+', label: 'Projects Delivered' },
  { number: '4', label: 'Core Services' },
  { number: '100%', label: 'Client Satisfaction' },
  { number: '5+', label: 'Years Experience' },
]

const testimonials = [
  {
    name: 'Kwame Asante',
    role: 'CEO, Tech Startup Ghana',
    content: 'Selase transformed our IT infrastructure. Their expertise and professionalism exceeded our expectations. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Ama Mensah',
    role: 'Restaurant Owner',
    content: 'The website and branding they created for our restaurant has increased our customer base significantly. Great work!',
    rating: 5,
  },
  {
    name: 'Kojo Osei',
    role: 'Church Administrator',
    content: 'Their church management system has streamlined our operations. The team is professional and delivers on time.',
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gold-400 rounded-full blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary-400 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-gold-100 dark:bg-gold-900/20 rounded-full text-gold-800 dark:text-gold-200 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-gold-500 rounded-full mr-2"></span>
              IT & Design Excellence in Ghana
            </div>
            
            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-gray-900 dark:text-white mb-6 leading-tight">
              We Design, Build & <span className="gradient-text">Fix</span>
              <br />
              Digital Systems for <span className="gradient-text">Businesses</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Professional IT solutions tailored for Ghanaian businesses. From laptop repairs to custom websites and branding, 
              I deliver reliable digital services that help your business grow and operate efficiently.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button href="/contact" variant="primary" size="lg" className="btn-hover-lift">
                Get a Free Consultation
                <FiArrowRight className="ml-2" />
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                View Our Work
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-gold-600 dark:text-gold-400 font-display">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white mb-4">
              Our Core Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Professional digital services designed to help your business thrive in Ghana's competitive market.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card href={service.href} className="h-full card-hover">
                  <div className="w-12 h-12 bg-gold-100 dark:bg-gold-900/20 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-gold-600 dark:text-gold-400" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center text-gold-600 dark:text-gold-400 font-medium">
                    Learn more
                    <FiArrowRight className="ml-2" />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our services.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Ready to Grow Your Business?
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Let's build something remarkable together. Reach out today for a free consultation and quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="secondary" size="lg" className="btn-hover-lift">
                Get a Free Consultation
                <FiArrowRight className="ml-2" />
              </Button>
              <Button href="mailto:info@selaseitsolutions.com" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-600">
                Email Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
