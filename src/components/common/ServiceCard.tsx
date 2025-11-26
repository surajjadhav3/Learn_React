import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

interface ServiceCardProps {
  title: string
  image: string
  link: string
  index?: number
}

const ServiceCard = ({ title, image, link, index = 0 }: ServiceCardProps) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(link)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer group transition-all duration-300"
      onClick={handleClick}
    >
      <div className="relative h-80 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-serif font-bold text-gray-900 group-hover:text-amber-600 transition-colors duration-300">
          {title}
        </h3>
      </div>
    </motion.div>
  )
}

export default ServiceCard

