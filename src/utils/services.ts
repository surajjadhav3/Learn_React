export interface Service {
  id: string
  title: string
  icon: string
  priceRange: string
  description: string
}

export const services: Service[] = [
  {
    id: 'wedding',
    title: 'Wedding Photography',
    icon: '💍',
    priceRange: '₹25,000 – ₹2,00,000',
    description: 'Full wedding coverage, candid + traditional.',
  },
  {
    id: 'maternity',
    title: 'Maternity Shoot',
    icon: '🤰',
    priceRange: '₹5,000 – ₹35,000',
    description: 'Indoor/outdoor styled maternity portraits.',
  },
  {
    id: 'baby',
    title: 'Baby / Kids Shoot',
    icon: '👶',
    priceRange: '₹4,000 – ₹25,000',
    description: 'Newborn, toddler, and kids portraits.',
  },
  {
    id: 'product',
    title: 'Product Photography',
    icon: '📦',
    priceRange: '₹3,000 – ₹80,000',
    description: 'E-commerce, catalogue, and creative product shots.',
  },
]

