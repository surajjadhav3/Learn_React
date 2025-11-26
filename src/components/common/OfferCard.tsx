import { motion } from 'framer-motion'
import { useScrollToSection } from '../../hooks/useScrollToSection'
import { SECTION_IDS } from '../../utils/constants'

interface OfferCardProps {
  title: string
  discount: string
  description: string
  validTill?: string
  index?: number
}

const OfferCard = ({ title, discount, description, validTill, index = 0 }: OfferCardProps) => {
  const { scrollTo } = useScrollToSection()

  const handleBookNow = () => {
    scrollTo(SECTION_IDS.CONTACT)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-xl hover:shadow-2xl p-8 border border-gray-100 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-2xl font-serif font-bold text-gray-900 pr-4">{title}</h3>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
          className="bg-gradient-to-br from-rose-500 to-pink-600 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg flex-shrink-0"
        >
          {discount}
        </motion.div>
      </div>
      <p className="text-gray-700 mb-6 leading-relaxed text-lg">{description}</p>
      {validTill && (
        <p className="text-sm text-gray-500 mb-6 font-medium">Valid till: {validTill}</p>
      )}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleBookNow}
        className="w-full bg-gray-900 text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
      >
        Book Now
      </motion.button>
    </motion.div>
  )
}

export default OfferCard

