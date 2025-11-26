import { motion } from 'framer-motion'

interface SectionTitleProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

const SectionTitle = ({ title, subtitle, align = 'center' }: SectionTitleProps) => {
  const alignmentClass = align === 'center' ? 'text-center' : 'text-left'

  return (
    <div className={alignmentClass}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 mb-6 tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

export default SectionTitle

