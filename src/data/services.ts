import type { ServicePackage } from '@/types';

/** DEMO PACKAGES — fictional prices in INR. Update `priceFrom` and `features` freely. */
export const services: ServicePackage[] = [
  {
    id: 'wedding',
    title: 'Wedding Photography',
    eventType: 'Wedding',
    priceFrom: 45000,
    summary: 'Every ritual, every glance, every tear of joy — documented beautifully from dawn to farewell.',
    features: ['Full-day photography', 'Candid photography', 'Traditional photography', 'Edited photographs', 'Online photo gallery'],
    image: '1587271407850-8d438ca9fdf2',
    featured: true,
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding Photography',
    eventType: 'Pre-Wedding',
    priceFrom: 18000,
    summary: 'A cinematic story of the two of you — planned around your personalities and favourite places.',
    features: ['Couple photoshoot', 'Creative concepts', 'Location planning', 'Edited photographs', 'Cinematic short video'],
    image: '1604017011826-d3b4c23f8914',
  },
  {
    id: 'engagement',
    title: 'Engagement Photography',
    eventType: 'Engagement',
    priceFrom: 15000,
    summary: 'The ring, the rush and the celebration — candid coverage of the day it all becomes official.',
    features: ['Event coverage', 'Candid moments', 'Edited photographs', 'Online gallery'],
    image: '1515934751635-c81c6bc9a2d8',
  },
  {
    id: 'portrait',
    title: 'Portrait Photography',
    eventType: 'Portrait',
    priceFrom: 5000,
    summary: 'Refined personal, family or professional portraits that feel effortless and true to you.',
    features: ['Professional portrait session', 'Multiple edited images', 'Studio or outdoor shoot'],
    image: '1623091410901-00e2d268901f',
  },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
