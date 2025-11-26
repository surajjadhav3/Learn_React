import SectionTitle from '../common/SectionTitle'
import OfferCard from '../common/OfferCard'
import { offers } from '../../utils/constants'

const OffersSection = () => {
  return (
    <div className="py-32 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Special Offers"
          subtitle="Limited time deals on our premium photography packages. Book now and save on your special moments."
          align="center"
        />
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offers.map((offer, index) => (
            <OfferCard
              key={index}
              title={offer.title}
              discount={offer.discount}
              description={offer.description}
              validTill={offer.validTill}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default OffersSection
