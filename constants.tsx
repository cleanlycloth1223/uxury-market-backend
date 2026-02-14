
import React from 'react';

export const COLORS = {
  primary: '#f472b6', // Pink 400
  secondary: '#e11d48', // Rose 600
  accent: '#fb7185', // Rose 400
  background: '#fffafb', // Soft blush
  roseGold: '#d49383',
};

export const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'Silk Rose Gown',
    description: 'A luxurious floor-length silk gown in soft blush pink.',
    price: 450,
    category: 'Apparel',
    stock: 12,
    image: 'https://picsum.photos/seed/dress1/600/800',
    rating: 4.8,
    tags: ['Luxury', 'Silk', 'Gown'],
    reviews: [
      { id: 'r1', username: 'Amira K.', rating: 5, comment: 'Exquisite quality. The silk feels like a dream against the skin.', date: '2024-03-15' },
      { id: 'r2', username: 'Sophia L.', rating: 4, comment: 'Beautiful fit, though it took a bit longer to arrive than expected.', date: '2024-03-10' }
    ]
  },
  {
    id: '2',
    name: 'Crystal Quartz Watch',
    description: 'Elegant rose gold watch with genuine quartz crystal face.',
    price: 890,
    category: 'Accessories',
    stock: 5,
    image: 'https://picsum.photos/seed/watch1/600/800',
    rating: 4.9,
    tags: ['Rose Gold', 'Watch', 'Jewelry'],
    reviews: [
      { id: 'r3', username: 'Elena V.', rating: 5, comment: 'A masterpiece. I get compliments every time I wear it.', date: '2024-02-28' }
    ]
  },
  {
    id: '3',
    name: 'Velvet Clutch Bag',
    description: 'Deep rose velvet clutch with gold chain detailing.',
    price: 220,
    category: 'Bags',
    stock: 25,
    image: 'https://picsum.photos/seed/bag1/600/800',
    rating: 4.5,
    tags: ['Velvet', 'Clutch', 'Evening'],
    reviews: [
      { id: 'r4', username: 'Nora H.', rating: 4, comment: 'Perfect for weddings. The velvet is very high quality.', date: '2024-03-20' }
    ]
  },
  {
    id: '4',
    name: 'Blush Satin Heels',
    description: 'Designer satin heels with pearl embellishments.',
    price: 340,
    category: 'Footwear',
    stock: 8,
    image: 'https://picsum.photos/seed/heels1/600/800',
    rating: 4.7,
    tags: ['Satin', 'Heels', 'Wedding'],
    reviews: []
  }
];

export const CATEGORIES = ['All', 'Apparel', 'Accessories', 'Bags', 'Footwear', 'Beauty'];

export const CURRENCIES: Record<string, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  SAR: { symbol: 'ر.س', rate: 3.75 },
  AED: { symbol: 'د.إ', rate: 3.67 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 }
};
