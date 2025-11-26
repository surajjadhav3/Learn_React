import { useParams } from 'react-router-dom'

const ServiceDetails = () => {
  const { slug } = useParams<{ slug: string }>()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Service Details
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Service Slug: {slug}
          </p>
          <p className="text-gray-500">
            Service Details Page - Placeholder
          </p>
        </div>
      </div>
    </div>
  )
}

export default ServiceDetails

