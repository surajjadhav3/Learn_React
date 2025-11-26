import { cdn } from '../utils/cdn'

export interface AboutUs {
  title: string
  description: string
  highlights: string[]
  coverImage: string
}

export interface TeamMember {
  name: string
  role: string
  image: string
}

export interface FAQ {
  question: string
  answer: string
}

export const aboutUs: AboutUs = {
  title: 'About Our Studio',
  description: `
    We are a professional photography studio specializing in maternity, baby,
    wedding, and corporate shoots. Our mission is to capture timeless memories
    with creativity, emotion, and premium quality.
  `.trim(),
  highlights: [
    '10+ years of professional experience',
    '3000+ successful photoshoots',
    'High-end editing and cinematic color grading',
    'Award-winning photographers',
  ],
  coverImage: cdn('about/cover', { w: 1600, q: 'auto', f: 'auto' }),
}

// Reuse team members from constants.ts (imported for consistency)
export const teamMembers: TeamMember[] = [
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

export const faqList: FAQ[] = [
  {
    question: 'How many edited photos do I get?',
    answer: 'You will receive 25–50 fully edited photos depending on the package.',
  },
  {
    question: 'Do you provide raw images?',
    answer: 'Yes, raw images are available on request.',
  },
  {
    question: 'Do you offer outdoor photoshoots?',
    answer: 'Yes, we provide both studio and outdoor sessions.',
  },
  {
    question: 'How early should I book?',
    answer: 'We recommend booking at least 7–10 days in advance.',
  },
  {
    question: 'What is included in the photography package?',
    answer: 'Our packages include professional photography, basic editing, high-resolution images, and a private online gallery.',
  },
  {
    question: 'Can I request specific locations for the shoot?',
    answer: 'Absolutely! We work with clients to choose the perfect location that matches their vision and style.',
  },
  {
    question: 'Do you offer video services?',
    answer: 'Yes, we provide videography services for weddings and special events. Contact us for details.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We require 48 hours notice for cancellations. A 50% deposit is required to secure your booking.',
  },
]

