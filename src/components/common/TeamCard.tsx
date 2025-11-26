import { motion } from 'framer-motion'

interface TeamCardProps {
  name: string
  role: string
  image: string
  index?: number
}

const TeamCard = ({ name, role, image, index = 0 }: TeamCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="text-center"
    >
      <div className="relative mb-4 inline-block">
        <motion.div
          whileHover={{ rotate: 5 }}
          className="rounded-full overflow-hidden w-48 h-48 mx-auto shadow-lg border-4 border-white"
        >
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-1">{name}</h3>
      <p className="text-gray-600">{role}</p>
    </motion.div>
  )
}

export default TeamCard

