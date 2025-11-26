export interface Testimonial {
  id: number
  name: string
  avatar: string
  review: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    review: 'Absolutely amazing experience! The team captured our wedding perfectly. Every photo tells a story and brings back beautiful memories. Highly professional and creative.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    review: 'The maternity shoot was beyond our expectations. The photographer made us feel so comfortable and the results were stunning. We will treasure these photos forever.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    review: 'Professional, creative, and patient! Our baby shoot turned out incredible. The attention to detail and ability to capture those precious moments is unmatched.',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    review: 'Outstanding corporate photography services. The team understood our brand perfectly and delivered high-quality images that we use across all our marketing materials.',
    rating: 5,
  },
]

