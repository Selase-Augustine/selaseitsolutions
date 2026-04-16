import { FiStar } from 'react-icons/fi'

interface Testimonial {
  name: string
  role: string
  content: string
  rating: number
}

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-200">
      {/* Rating Stars */}
      <div className="flex items-center mb-4">
        {[...Array(testimonial.rating)].map((_, index) => (
          <FiStar key={index} className="w-5 h-5 text-gold-500 fill-current" />
        ))}
        {[...Array(5 - testimonial.rating)].map((_, index) => (
          <FiStar key={index} className="w-5 h-5 text-gray-300 dark:text-gray-600" />
        ))}
      </div>
      
      {/* Content */}
      <blockquote className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        "{testimonial.content}"
      </blockquote>
      
      {/* Author */}
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <div className="font-semibold text-gray-900 dark:text-white">
            {testimonial.name}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {testimonial.role}
          </div>
        </div>
      </div>
    </div>
  )
}
