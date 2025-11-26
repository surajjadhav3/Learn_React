import SectionTitle from '../common/SectionTitle'
import ServiceCard from '../common/ServiceCard'
import { services } from '../../utils/constants'

const ServicesSection = () => {
  return (
    <div className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Services"
          subtitle="Capturing life's precious moments with professional photography and artistic vision"
          align="center"
        />
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              title={service.title}
              image={service.image}
              link={`/services/${service.slug}`}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ServicesSection
