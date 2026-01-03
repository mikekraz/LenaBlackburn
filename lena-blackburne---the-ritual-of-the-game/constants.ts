
import { Product, TimelineEvent } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'The Original Clubhouse Tub',
    price: 85.00,
    description: 'The standard choice for professional clubhouses. Enough mud to prepare approximately 1,000 baseballs.',
    size: '32 oz (Professional)',
    badge: 'Official MLB Size',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    name: 'Personal Dugout Tin',
    price: 34.00,
    description: 'Perfect for individual players, high school coaches, and collectors. Hand-harvested and aged.',
    size: '8 oz (Personal)',
    image: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3',
    name: 'Heritage Bundle',
    price: 110.00,
    description: 'Includes a Clubhouse Tub, a Personal Tin, and a commemorative history booklet.',
    size: 'Bundle',
    badge: 'Best Value',
    image: 'https://images.unsplash.com/photo-1533035350251-aa8b8e208d95?auto=format&fit=crop&q=80&w=800'
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '1938',
    title: 'The Discovery',
    description: 'Lena Blackburne, a third-base coach for the Philadelphia Athletics, discovers a unique mud in a New Jersey creek that perfectly removes the "sheen" from new baseballs without damaging the leather.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800'
  },
  {
    year: '1940s',
    title: 'MLB Adoption',
    description: 'The American League adopts the mud as its official ball-rubbing compound. National League follows shortly after, ending the era of unstable tobacco juice and shoe polish experiments.'
  },
  {
    year: 'Present Day',
    title: 'A Living Tradition',
    description: 'The mud is still harvested from the same secret location by the same family, processed by hand to ensure the exact consistency required for the modern game.',
    image: 'https://images.unsplash.com/photo-1591337676887-a217a6970c8a?auto=format&fit=crop&q=80&w=800'
  }
];
