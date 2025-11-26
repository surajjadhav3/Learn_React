import { motion } from 'framer-motion'
import SectionTitle from '../../components/common/SectionTitle'
import { teamMembers } from '../../constants/info'

const Team = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Team"
          subtitle="Meet the talented photographers behind the lens"
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6"
            >
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-64 w-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mt-3">{member.name}</h3>
              <p className="text-gray-500 mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Team

