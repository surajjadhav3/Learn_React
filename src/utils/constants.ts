// utils/constants.ts
import { cdn } from './cdn'

export const SECTION_IDS = {
  HERO: 'hero',
  SERVICES: 'services',
  OFFERS: 'offers',
  TEAM: 'team',
  CONTACT: 'contact',
} as const

export type SectionId = typeof SECTION_IDS[keyof typeof SECTION_IDS]

export interface Service {
  title: string
  image: string
  slug: string
}

export interface Offer {
  title: string
  discount: string
  description: string
  validTill?: string
}

export interface TeamMember {
  name: string
  role: string
  image: string
}

export interface AlbumCategory {
  id: string
  title: string
  cover: string
  images: string[]
}

export const services: Service[] = [
  {
    title: 'Baby & Maternity Shoot',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&h=600&fit=crop',
    slug: 'maternity-shoot',
  },
  {
    title: 'Pre-Wedding & Wedding Shoot',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
    slug: 'wedding-shoot',
  },
  {
    title: 'Product & Corporate Photography',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    slug: 'product-photography',
  },
]

export const offers: Offer[] = [
  {
    title: 'Summer Special',
    discount: '30% OFF',
    description:
      'Book any wedding package and get 30% off on pre-wedding shoot. Perfect for capturing your love story!',
    validTill: 'December 31, 2024',
  },
  {
    title: 'Newborn Package',
    discount: '25% OFF',
    description:
      'Special discount on baby shoot packages. Includes 50 edited photos and a beautiful photo album.',
    validTill: 'January 15, 2025',
  },
  {
    title: 'Corporate Bundle',
    discount: '20% OFF',
    description:
      'Get professional corporate photography for your business events, team photos, and marketing materials.',
    validTill: 'February 28, 2025',
  },
  {
    title: 'Maternity Magic',
    discount: '35% OFF',
    description:
      'Celebrate your journey with our maternity photography package. Includes outdoor and studio sessions.',
    validTill: 'March 31, 2025',
  },
]

export const team: TeamMember[] = [
  {
    name: 'Sarah Johnson',
    role: 'Lead Photographer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    name: 'Michael Chen',
    role: 'Wedding Specialist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Portrait Photographer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
  {
    name: 'David Kim',
    role: 'Product & Corporate',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    name: 'Lisa Anderson',
    role: 'Maternity & Baby',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
  },
  {
    name: 'James Wilson',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
  },
]

// Album Image Generator (without extension)
export const generateImagePaths = (baseFolder: string, count: number): string[] => {
  return Array.from({ length: count }, (_, index) => {
    const num = String(index + 1).padStart(2, '0')
    return `${baseFolder}/image_${num}`
  })
}

// PURE album categories (no cdn processing here)
// NOTE: Public IDs should match exactly what's in Cloudinary
// Based on your Cloudinary URL structure, the public ID format should be:
// - With folder: 'albums/baby-maternity/image_01_vndwey'
// - Without folder: 'image_01_vndwey'
// Use the format that matches your actual Cloudinary public IDs
export const albumCategories: AlbumCategory[] = [
  {
    id: 'baby-maternity',
    title: 'Baby & Maternity',
    cover: 'image_01_vndwey',
    images: [
      'image_01_vndwey',
      'image_02_zqgte4',
    ],
  },
  {
    id: 'prewedding-wedding',
    title: 'Pre-Wedding & Wedding',
    cover: 'image_01_ttnqxm',
    images: [
      'image_01_ttnqxm',
      'image_02_wbg114',
    ],
  },
  {
    id: 'product-corporate',
    title: 'Product & Corporate',
    cover: 'image_01_tdbsqd',
    images: [
      'image_01_tdbsqd',
      'image_02_rfv72e',
    ],
  },
]
