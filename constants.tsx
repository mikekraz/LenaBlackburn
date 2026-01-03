
import React from 'react';
import { Product, TimelineEvent } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Personal Tin (3.5oz)',
    price: 24.99,
    category: 'Personal',
    image: 'https://picsum.photos/seed/mud1/600/600',
    description: 'Perfect for local coaches and individual players looking for that pro grip.'
  },
  {
    id: 'p2',
    name: 'Professional Clubhouse Tub (16oz)',
    price: 69.99,
    category: 'Professional',
    image: 'https://picsum.photos/seed/mud2/600/600',
    description: 'The standard choice for Minor League and collegiate clubs.'
  },
  {
    id: 'p3',
    name: 'Institutional Master Pail (5 Gallon)',
    price: 499.99,
    category: 'Institutional',
    image: 'https://picsum.photos/seed/mud3/600/600',
    description: 'Bulk supply for MLB training facilities and large stadium operations.'
  },
  {
    id: 'b1',
    name: 'Full Season Subscription Pack',
    price: 189.99,
    category: 'Professional',
    isBundle: true,
    image: 'https://picsum.photos/seed/bundle1/600/600',
    description: 'A recurring shipment of 3 Professional tubs every 4 months. Save 15%.'
  },
  {
    id: 'm1',
    name: 'Vintage "1938" Heritage Tee',
    price: 32.00,
    category: 'Merch',
    image: 'https://picsum.photos/seed/tee1/600/600',
    description: 'Soft-wash cotton tee featuring the original Lena Blackburne signature.'
  },
  {
    id: 'm2',
    name: 'Clubhouse Snapback',
    price: 28.00,
    category: 'Merch',
    image: 'https://picsum.photos/seed/hat1/600/600',
    description: 'Navy blue with heritage cream embroidery.'
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '1938',
    title: 'The Discovery',
    description: 'Lena Blackburne discovers a secret mud source in the Delaware River that perfectly removes baseball shine.',
    image: 'https://picsum.photos/seed/1938/800/500'
  },
  {
    year: '1950',
    title: 'Standard of Excellence',
    description: 'The mud becomes the officially mandated preparation method for all American League baseballs.',
    image: 'https://picsum.photos/seed/1950/800/500'
  },
  {
    year: '1970',
    title: 'The Hall of Fame',
    description: 'The Cooperstown Hall of Fame inducts a container of the mud into its permanent collection.',
    image: 'https://picsum.photos/seed/1970/800/500'
  },
  {
    year: 'Today',
    title: 'Modern Mastery',
    description: 'Still hand-harvested from the same secret location, serving every MLB team in existence.',
    image: 'https://picsum.photos/seed/today/800/500'
  }
];

export const Icons = {
  Cart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
  ),
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
  )
};
