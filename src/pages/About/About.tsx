import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { aboutUs } from '../../constants/info'
import { useScrollToSection } from '../../hooks/useScrollToSection'
import { SECTION_IDS } from '../../utils/constants'

const About = () => {
  const { scrollTo } = useScrollToSection()

  const handleContactClick = () => {
    // Navigate to home and scroll to contact
    scrollTo(SECTION_IDS.CONTACT)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Hero Section with Cover Image */}
        <div className="relative h-72 md:h-96 w-full overflow-hidden">
          <img
            src={aboutUs.coverImage}
            alt="About Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute inset-0 flex items-end justify-center pb-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-white text-center"
            >
              {aboutUs.title}
            </motion.h1>
          </div>
        </div>

        {/* About Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {aboutUs.description}
            </p>

            {/* Highlights List */}
            <ul className="mt-8 space-y-3">
              {aboutUs.highlights.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-green-500 text-xl font-bold mt-0.5">✔</span>
                  <span className="text-gray-700 text-lg">{item}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-10"
            >
              <Link
                to="/"
                onClick={(e) => {
                  e.preventDefault()
                  handleContactClick()
                }}
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default About

