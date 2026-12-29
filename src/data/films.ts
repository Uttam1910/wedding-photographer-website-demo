import type { PhotoKey } from './images'

export interface Film {
  id: string
  couple: string
  title: string
  location: string
  duration: string
  cover: PhotoKey
  description: string
}

export const films: Film[] = [
  {
    id: 'rhea-kabir',
    couple: 'Rhea & Kabir',
    title: 'Goa Sunset Film',
    location: 'Goa',
    duration: '4:12',
    cover: 'gen-goa-sunset',
    description: 'Barefoot vows in the surf, warm sunflare and an evening that lingered long past twilight.',
  },
  {
    id: 'rohan-priya',
    couple: 'Rohan & Priya',
    title: 'Udaipur Palace Film',
    location: 'Udaipur',
    duration: '5:38',
    cover: 'gen-udaipur-balcony',
    description: 'Candlelit sandstone balconies, Lake Pichola reflections and quiet stolen glances.',
  },
  {
    id: 'karan-ishita',
    couple: 'Karan & Ishita',
    title: 'Jaipur Heritage Film',
    location: 'Jaipur',
    duration: '3:54',
    cover: 'gen-palace-shadow',
    description: 'Royal courtyards, warm shadows and timeless 35mm storytelling.',
  },
]
