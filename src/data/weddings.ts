import type { PhotoKey } from './images'

export interface StoryChapter {
  id: string
  eyebrow: string
  title: string
  text: string
  photos: PhotoKey[]
  layout: 'pair' | 'wide' | 'trio' | 'feature'
}

export interface WeddingStory {
  slug: string
  couple: string
  location: string
  date: string
  intro: string
  hero: PhotoKey
  gallery: PhotoKey[]
  chapters: StoryChapter[]
  quote: { text: string; by: string }
  credits: string[]
}

export const featuredWedding: WeddingStory = {
  slug: 'aarav-meera',
  couple: 'Rhea & Kabir',
  location: 'Udaipur & Goa',
  date: 'Winter 2026',
  intro:
    'Candlelit palace archways in Udaipur followed by barefoot sunset vows along the Goa coast — intimate, unposed, and shot on 35mm film.',
  hero: 'gen-udaipur-balcony',
  gallery: ['gen-palace-shadow', 'gen-goa-sunset', 'gen-crimson-veil', 'gen-dupatta-shadow'],
  chapters: [
    {
      id: 'ceremony',
      eyebrow: 'Chapter one',
      title: 'The Ceremony',
      text: 'Beneath carved sandstone arches in Udaipur, warm late-afternoon light spilled across the courtyard as Rhea and Kabir stood together in quiet stillness.',
      photos: ['gen-palace-shadow', 'gen-udaipur-balcony'],
      layout: 'feature',
    },
    {
      id: 'portraits',
      eyebrow: 'Chapter two',
      title: 'Portraits',
      text: 'Sheer crimson and gold-embroidered veils, soft shadows, and unscripted moments stolen between rituals.',
      photos: ['gen-crimson-veil', 'gen-dupatta-shadow'],
      layout: 'pair',
    },
    {
      id: 'details',
      eyebrow: 'Chapter three',
      title: 'The Details',
      text: 'Hennaed hands, heirloom bangles, and candlelight — every tactile detail captured on 35mm film.',
      photos: ['gen-candlelit-hands'],
      layout: 'wide',
    },
    {
      id: 'candid',
      eyebrow: 'Chapter four',
      title: 'Candid Moments',
      text: 'The best frames were never posed — a whispered laugh under a sheer dupatta, a hand resting softly over his heart.',
      photos: ['gen-dupatta-shadow', 'gen-udaipur-balcony', 'gen-crimson-veil'],
      layout: 'trio',
    },
    {
      id: 'reception',
      eyebrow: 'Chapter five',
      title: 'Twilight by the Water',
      text: 'As dusk settled over the Goa coast, floating candles lit the infinity pool overlooking the sea.',
      photos: ['gen-goa-pool'],
      layout: 'wide',
    },
    {
      id: 'couple',
      eyebrow: 'Chapter six',
      title: 'Just the Two of Us',
      text: 'We ended the celebration barefoot in the Goa surf at golden hour — windswept silk, warm sunflare, and just the two of them.',
      photos: ['gen-goa-sunset', 'gen-palace-shadow'],
      layout: 'pair',
    },
  ],
  quote: {
    text: 'We didn’t want posed pictures. We wanted to remember how it felt — and somehow, every photograph does.',
    by: 'Rhea & Kabir',
  },
  credits: ['Photography & film: lens & love', 'Locations: Lake Pichola, Udaipur & North Goa', 'Format: 35mm Kodak Portra & Digital'],
}
