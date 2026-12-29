import type { PhotoKey } from './images'

export type CategoryId = 'weddings' | 'engagements' | 'pre-wedding' | 'couples' | 'events'

export interface Category {
  id: CategoryId
  title: string
  subtitle: string
  cover: PhotoKey
}

export const categories: Category[] = [
  { id: 'weddings', title: 'Weddings', subtitle: 'Backless couture & royal shadows', cover: 'gen-udaipur-balcony' },
  { id: 'engagements', title: 'Engagements', subtitle: 'Candlelit & twilight silhouettes', cover: 'gen-goa-pool' },
  { id: 'pre-wedding', title: 'Pre-Wedding', subtitle: 'Sheer veil & palace light', cover: 'gen-dupatta-shadow' },
  { id: 'couples', title: 'Couples', subtitle: 'Goa surf & raw chemistry', cover: 'gen-goa-sunset' },
  { id: 'events', title: 'Events', subtitle: 'Veiled & candlelit moments', cover: 'gen-crimson-veil' },
]

export interface PortfolioItem {
  photo: PhotoKey
  category: CategoryId
  caption: string
  tradition?: string
}

/** 100% original studio 35mm film collection — zero third-party real-people photos. */
export const portfolio: PortfolioItem[] = [
  { photo: 'gen-palace-shadow', category: 'weddings', caption: 'In the shadows of the sandstone arch', tradition: 'Jaipur Royal' },
  { photo: 'gen-udaipur-balcony', category: 'weddings', caption: 'Twilight over Lake Pichola', tradition: 'Udaipur Couture' },
  { photo: 'gen-goa-sunset', category: 'couples', caption: 'Barefoot in the Goa surf at golden hour', tradition: 'Goa Coast' },
  { photo: 'gen-crimson-veil', category: 'events', caption: 'Beneath the sheer crimson veil', tradition: 'Bridal Couture' },
  { photo: 'gen-goa-pool', category: 'engagements', caption: 'Candlelit infinity pool at dusk', tradition: 'Goa Twilight' },
  { photo: 'gen-haldi-glow', category: 'events', caption: 'Marigold petals in morning light', tradition: 'Haldi Morning' },
  { photo: 'gen-sangeet-dance', category: 'events', caption: 'Sangeet twirl under jasmine lights', tradition: 'Jaipur Sangeet' },
  { photo: 'gen-beach-walk', category: 'couples', caption: 'Hand in hand along the Goa shore', tradition: 'Goa Coast' },
  { photo: 'gen-dupatta-shadow', category: 'pre-wedding', caption: 'Quietly beneath the gold-bordered veil', tradition: 'Palace Corridor' },
  { photo: 'gen-bridal-jhumka', category: 'weddings', caption: 'Gold jhumkas & jasmine in window light', tradition: 'Getting Ready' },
  { photo: 'gen-candlelit-hands', category: 'events', caption: 'Henna, gold bangles & candlelight', tradition: 'Intimate Details' },
  { photo: 'rings-box', category: 'engagements', caption: 'Heirloom wedding bands in velvet', tradition: 'Details' },
]
