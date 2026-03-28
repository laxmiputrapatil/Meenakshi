import { Product, Category, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { 
    label: 'Gemstones', 
    href: '/category/gemstones',
    sections: [
      {
        title: 'Rashi Ratna',
        items: [
          { name: 'Yellow Sapphire', image: 'https://gemsmantra.com/cdn/shop/collections/Yellow_Sapphire.jpg?v=1754975630&width=500', color: 'from-yellow-50 to-orange-50' },
          { name: 'Blue Sapphire', image: 'https://gemsmantra.com/cdn/shop/collections/Blue_Sapphire_Neelam_-_Gemsmantra-4015499.jpg?v=1741775821&width=500', color: 'from-blue-50 to-indigo-50' },
          { name: 'Ruby', image: 'https://gemsmantra.com/cdn/shop/collections/Ruby_8427c1d7-1fae-4965-8c8a-3f3499fa15a3.jpg?v=1741775066&width=500', color: 'from-red-50 to-rose-50' },
          { name: 'Emerald', image: 'https://gemsmantra.com/cdn/shop/collections/Emerald.jpg?v=1741776245&width=500', color: 'from-green-50 to-emerald-50' },
          { name: 'Red Coral', image: 'https://gemsmantra.com/cdn/shop/collections/Hessonite_Gomed_-_Gemsmantra-4015530.jpg?v=1741776376&width=500', color: 'from-red-50 to-orange-50' },
          { name: 'Hessonite', image: 'https://gemsmantra.com/cdn/shop/collections/Red_Coral_4c139e18-3fcb-4bd7-9373-fd50cef02607.jpg?v=1741774981&width=500', color: 'from-orange-50 to-amber-50' },
          { name: 'Pearl', image: 'https://gemsmantra.com/cdn/shop/collections/Pearl_be259c07-ed75-4fb1-9917-556239bd24cc.jpg?v=1741776790&width=500', color: 'from-gray-50 to-slate-100' },
          { name: 'Cats Eye', image: 'https://gemsmantra.com/cdn/shop/collections/Cats_Eye_Stone.jpg?v=1741776031&width=500', color: 'from-yellow-50 to-lime-50' },
        ]
      },
      {
        title: 'Vedic Gems',
        items: [
          { name: 'Opal', image: 'https://gemsmantra.com/cdn/shop/collections/Opal_Stone.jpg?v=1741776699&width=500', color: 'from-pink-50 to-blue-50' },
          { name: 'Turquoise', image: 'https://gemsmantra.com/cdn/shop/collections/Amber.png?v=1741775478&width=500', color: 'from-cyan-50 to-teal-50' },
          { name: 'Moonstone', image: 'https://gemsmantra.com/cdn/shop/collections/Amethyst_-_Gemsmantra-4015495.jpg?v=1741775516&width=500', color: 'from-gray-50 to-blue-50' },
          { name: 'Peridot', image: 'https://gemsmantra.com/cdn/shop/collections/Apatite.jpg?v=1741775560&width=500', color: 'from-green-50 to-lime-50' }
        ]
      },
      {
        title: 'Other Gems',
        items: [
          { name: 'Amethyst', image: 'https://gemsmantra.com/cdn/shop/collections/Amethyst_-_Gemsmantra-4015495.jpg?v=1741775516&width=630', color: 'from-purple-50 to-violet-50' },
          { name: 'Aquamarine', image: 'https://gemsmantra.com/cdn/shop/collections/Aquamarine.jpg?v=1741775603&width=500', color: 'from-cyan-50 to-sky-50' },
          { name: 'Topaz', image: 'https://gemsmantra.com/cdn/shop/collections/Iolite.jpg?v=1741776455&width=500', color: 'from-yellow-50 to-amber-50' }
        ]
      }
    ]
  },
  { 
    label: 'Rudraksha', 
    href: '/category/rudraksha',
    subCategories: [
      { name: '1 Mukhi Rudraksha Savar', image: 'https://gemsmantra.com/cdn/shop/files/1_Mukhi_Savar_SKU1M001_creative_33062e60-a799-4f7e-b1d0-8fb3082b8a5c.jpg?crop=center&height=200&v=1747739692&width=200' },
      { name: '2 Mukhi Rudraksha', image: 'https://gemsmantra.com/cdn/shop/files/KAN00985_1_acc92829-3454-40e3-8420-e0319b08d88e.jpg?crop=center&height=200&v=1747742395&width=200' },
      { name: '3 Mukhi Rudraksha', image: 'https://gemsmantra.com/cdn/shop/files/3_Mukhi_Rudraksha_SKU1037R_288e49fa-f51c-4e08-9459-724bae880d4b.jpg?crop=center&height=200&v=1747739966&width=200' },
      { name: '4 Mukhi Rudraksha', image: 'https://gemsmantra.com/cdn/shop/files/4_Mukhi_Rudraksha_SKU1038R_creative_c2f21da3-d77e-4492-8e67-9c14fb8b150c.jpg?crop=center&height=200&v=1747740017&width=200' },
      { name: '5 Mukhi Rudraksha', image: 'https://gemsmantra.com/cdn/shop/files/5_Mukhi_Rudraksha_SKU1039R_519150d3-91bc-41ee-b42f-ec35527c3f78.jpg?crop=center&height=200&v=1748260615&width=200' },
       { name: '6 Mukhi Rudraksha', image: 'https://gemsmantra.com/cdn/shop/files/6_Mukhi_Rudraksha_SKU1040M_cef90331-31a8-4282-85aa-0da177b7fecf.jpg?crop=center&height=200&v=1747740114&width=200' },
    ]
  },
  { 
    label: 'Mala', 
    href: '/category/earrings',
    subCategories: [
      { name: 'Crystal Mala', image: 'https://gemsmantra.com/cdn/shop/files/Rose-Quartz-Mala.jpg?crop=center&height=200&v=1746779726&width=200' },
      { name: 'Tulsi Mala', image: 'https://gemsmantra.com/cdn/shop/files/TM001_GRAPHIC_fe0ead66-f5fe-4b9c-9e05-fa1fe3374ee3.jpg?crop=center&height=200&v=1748944599&width=200' },
      { name: 'Karungali Mala', image: 'https://gemsmantra.com/cdn/shop/files/KAN00028.jpg?crop=center&height=200&v=1749110183&width=200' },
      { name: 'Rudraksha Mala', image: 'https://gemsmantra.com/cdn/shop/collections/Rudraksha_Mala_-_Gemsmantra-4015568.jpg?crop=center&height=200&v=1763548813&width=200' },
       { name: 'Japa Mala', image: 'https://gemsmantra.com/cdn/shop/files/DSC0264.jpg?crop=center&height=200&v=1744202674&width=200' },
        { name: 'Sliver Rudraksha Mala', image: 'https://gemsmantra.com/cdn/shop/collections/Silver_Mala_Menu.jpg?crop=center&height=200&v=1763548767&width=200' }
    ]
  },
  // { 
  //   label: 'Necklaces', 
  //   href: '/category/necklaces',
  //   subCategories: [
  //     { name: 'Chains', image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=200' },
  //     { name: 'Pendants', image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=200' },
  //     { name: 'Mangalsutras', image: 'https://images.unsplash.com/photo-1603974372310-bf2d9ce79213?auto=format&fit=crop&q=80&w=200' },
  //     { name: 'Lariats', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=200' }
  //   ]
  // },
  { 
    label: 'Bracelets', 
    href: '/category/bracelets',
    subCategories: [
      { name: 'Dhan Yog Bracelets', image: 'https://gemsmantra.com/cdn/shop/files/IMG_7846.jpg?crop=center&height=200&v=1765957636&width=200' },
      { name: 'Amethyst Bracelets', image: 'https://gemsmantra.com/cdn/shop/files/DSC03458.jpg?crop=center&height=200&v=1763020149&width=200' },
      { name: 'Green Aventurine Bracelets', image: 'https://gemsmantra.com/cdn/shop/files/KAN03506.jpg?crop=center&height=200&v=1763020217&width=200' },
      { name: 'Cat`s Eye Bracelets', image: 'https://gemsmantra.com/cdn/shop/files/SKU277_2_d77dcf76-e544-4024-bb3f-0adb8784e063.jpg?crop=center&height=200&v=1763020307&width=200' },
      { name: 'Pyrite Bracelets', image: 'https://gemsmantra.com/cdn/shop/files/2_21b8c99e-4649-455d-b9b0-40ce5db5c0f0.jpg?crop=center&height=200&v=1763020700&width=200' },
      { name: 'Peral Bracelets', image: 'https://gemsmantra.com/cdn/shop/files/KAN03527.jpg?crop=center&height=200&v=1759476885&width=200' },
    ]
  },
  { label: 'Gifts', href: '/category/gifts' },
];

export const HERO_SLIDES = [
 {
  id: 1,
  image: '../assets/gemstone.png',
  title: 'Precious Gemstones',
  subtitle: 'Natural & Certified Stones',
  offer: 'AUTHENTIC GEMS GUARANTEED',
  description: 'LAB-CERTIFIED NATURAL GEMSTONES WITH ORIGIN TRACEABILITY',
  details: [
    '100% Natural & untreated gemstones',
    'Internationally certified (GIA, IGI, GRS)',
    'Ethically sourced from mines worldwide',
    'Complete transparency in pricing',
    'Custom jewelry setting available'
  ],
  categories: [
    { name: 'Rubies', color: 'Red', price: 'From ₹15,000' },
    { name: 'Sapphires', color: 'Blue/Yellow/Pink', price: 'From ₹12,000' },
    { name: 'Emeralds', color: 'Green', price: 'From ₹18,000' },
    { name: 'Tanzanite', color: 'Violet-Blue', price: 'From ₹8,000' },
    { name: 'Aquamarine', color: 'Sky Blue', price: 'From ₹6,000' }
  ],
  benefits: [
    'Astrological benefits as per birth charts',
    'Investment value appreciation over time',
    'Unique & personalized jewelry pieces',
    'Healing properties & positive energy',
    'Passed down as family heirlooms'
  ],
  disclaimer: '*Each gemstone comes with certification. Custom designs may take 10-15 days.',
  cta: 'Explore Gemstones',
  align: 'right'
},
 {
  id: 2,
  image: '../assets/rudraksha1.png',
  title: 'Authentic Rudraksha',
  subtitle: 'Divine Beads with Spiritual Energy',
  offer: 'GENUINE NEPALESE RUDRAKSHA',
  description: 'DIRECTLY SOURCED FROM HIMALAYAN REGIONS',
  details: [
    '100% Genuine Nepalese Rudraksha beads',
    'Authenticated by experienced spiritual experts',
    'Natural & untreated with original texture',
    'Available in 1 to 21 Mukhi (faces)',
    'Custom malas and bracelets available'
  ],
  categories: [
    { name: '1 Mukhi', significance: 'Lord Shiva', price: 'From ₹25,000' },
    { name: '5 Mukhi', significance: 'Universal Peace', price: 'From ₹2,500' },
    { name: '7 Mukhi', significance: 'Goddess Lakshmi', price: 'From ₹4,500' },
    { name: '11 Mukhi', significance: 'Hanuman Ji', price: 'From ₹12,000' },
    { name: '14 Mukhi', significance: 'Lord Hanuman', price: 'From ₹25,000' }
  ],
  benefits: [
    'Enhances spiritual growth and meditation',
    'Promotes peace, calmness and reduces stress',
    'Improves concentration and mental clarity',
    'Protects from negative energies',
    'Balances chakras and improves health'
  ],
  disclaimer: '*Each Rudraksha comes with authenticity certificate. Proper wearing instructions provided.',
  cta: 'Browse Rudraksha',
  align: 'left'
},
  {
  id: 3,
  image: '../assets/bracellete.png',
  title: 'Exquisite Bracelets',
  subtitle: 'Wrist Adornments of Elegance',
  offer: 'COMPLIMENTARY SIZING',
  description: 'FREE SIZE ADJUSTMENT ON ALL BRACELETS',
  details: [
    'Handcrafted by skilled artisans',
    'Available in gold, silver, and platinum',
    'Adjustable sizes for perfect fit',
    'Mix & match with other jewelry',
    'Lifetime polishing service'
  ],
  categories: [
    { name: 'Diamond Tennis', style: 'Classic', price: 'From ₹45,000' },
    { name: 'Gold Chain', style: 'Traditional', price: 'From ₹32,000' },
    { name: 'Gemstone Beaded', style: 'Bohemian', price: 'From ₹18,000' },
    { name: 'Mangalsutra', style: 'Bridal', price: 'From ₹25,000' },
    { name: 'Contemporary', style: 'Modern', price: 'From ₹15,000' }
  ],
  benefits: [
    'Enhances any outfit instantly',
    'Perfect for gifting occasions',
    'Can be layered for trendier looks',
    'Durable designs for daily wear',
    'Timeless pieces that never go out of style'
  ],
  disclaimer: '*Free sizing available within 30 days of purchase. Showroom service only.',
  cta: 'Shop Bracelets',
  align: 'right'
}
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Gemstone', slug: 'rings', image: 'https://gemsmantra.com/cdn/shop/collections/Yellow_Sapphire.jpg?v=1754975630&width=630' },
  { id: '2', name: 'Rudraksha', slug: 'earrings', image: 'https://gemsmantra.com/cdn/shop/files/10_Mukhi_Rudraksha_SKU1044R_4c821e0d-f9ef-4c1c-b831-9a35abdf69a7.jpg?crop=center&height=200&v=1747740321&width=200' },
  { id: '3', name: 'Mala', slug: 'necklaces', image: 'https://gemsmantra.com/cdn/shop/files/KAN00028.jpg?crop=center&height=200&v=1749110183&width=200' },
  { id: '4', name: 'Bracelete', slug: 'bangles', image: 'https://gemsmantra.com/cdn/shop/files/SKU279_2_b13b272b-867b-4dcf-a75e-efaacd70c13f.jpg?crop=center&height=200&v=1763020759&width=200' },
  // { id: '5', name: 'Wedding', slug: 'wedding', image: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&q=80&w=300' },
  // { id: '6', name: 'Mangalsutras', slug: 'mangalsutras', image: 'https://images.unsplash.com/photo-1603974372310-bf2d9ce79213?auto=format&fit=crop&q=80&w=300' },
];

export const PRODUCTS: Product[] = [
  /* ===================== GEMSTONES ===================== */
  {
    id: 'g1',
    name: 'Yellow Sapphire (Pukhraj)',
    price: 42000,
    originalPrice: 48000,
    image: 'https://gemsmantra.com/cdn/shop/collections/Yellow_Sapphire.jpg?v=1754975630&width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/collections/Yellow_Sapphire.jpg?v=1754975630&width=500',
    category: 'Gemstones',
    rating: 4.8,
    reviews: 132,
    isBestSeller: true,
    metal: 'Gold',
    purity: 'Natural',
    weight: '5.25 ct'
  },
  {
    id: 'g2',
    name: 'Blue Sapphire (Neelam)',
    price: 95000,
    image: 'https://gemsmantra.com/cdn/shop/collections/Blue_Sapphire_Neelam_-_Gemsmantra-4015499.jpg?v=1741775821&width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/collections/Blue_Sapphire_Neelam_-_Gemsmantra-4015499.jpg?v=1741775821&width=500',
    category: 'Gemstones',
    rating: 4.9,
    reviews: 89,
    metal: 'Silver',
    purity: 'Natural',
    weight: '6.10 ct'
  },
  {
    id: 'g3',
    name: 'Emerald (Panna)',
    price: 68000,
    image: 'https://gemsmantra.com/cdn/shop/collections/Emerald.jpg?v=1741776245&width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/collections/Emerald.jpg?v=1741776245&width=500',
    category: 'Gemstones',
    rating: 4.7,
    reviews: 54,
    metal: 'Gold',
    purity: 'Natural',
    weight: '5.60 ct'
  },

  /* ===================== RUDRAKSHA ===================== */
  {
    id: 'r1',
    name: '1 Mukhi Rudraksha (Savar)',
    price: 125000,
    image: 'https://gemsmantra.com/cdn/shop/files/1_Mukhi_Savar_SKU1M001_creative_33062e60-a799-4f7e-b1d0-8fb3082b8a5c.jpg?width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/files/1_Mukhi_Savar_SKU1M001_creative_33062e60-a799-4f7e-b1d0-8fb3082b8a5c.jpg?width=500',
    category: 'Rudraksha',
    rating: 5.0,
    reviews: 21,
    isBestSeller: true,
    metal: 'Thread',
    purity: 'Nepali',
    weight: '3.2 g'
  },
  {
    id: 'r2',
    name: '5 Mukhi Rudraksha',
    price: 1200,
    image: 'https://gemsmantra.com/cdn/shop/files/5_Mukhi_Rudraksha_SKU1039R_519150d3-91bc-41ee-b42f-ec35527c3f78.jpg?width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/files/5_Mukhi_Rudraksha_SKU1039R_519150d3-91bc-41ee-b42f-ec35527c3f78.jpg?width=500',
    category: 'Rudraksha',
    rating: 4.8,
    reviews: 340,
    metal: 'Thread',
    purity: 'Nepali',
    weight: '1.8 g'
  },
  {
    id: 'r3',
    name: '6 Mukhi Rudraksha',
    price: 3200,
    image: 'https://gemsmantra.com/cdn/shop/files/6_Mukhi_Rudraksha_SKU1040M_cef90331-31a8-4282-85aa-0da177b7fecf.jpg?width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/files/6_Mukhi_Rudraksha_SKU1040M_cef90331-31a8-4282-85aa-0da177b7fecf.jpg?width=500',
    category: 'Rudraksha',
    rating: 4.7,
    reviews: 112,
    metal: 'Silver',
    purity: 'Nepali',
    weight: '2.1 g'
  },

  /* ===================== MALA ===================== */
  {
    id: 'm1',
    name: 'Rudraksha Japa Mala (108 Beads)',
    price: 2200,
    image: 'https://gemsmantra.com/cdn/shop/collections/Rudraksha_Mala_-_Gemsmantra-4015568.jpg?width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/collections/Rudraksha_Mala_-_Gemsmantra-4015568.jpg?width=500',
    category: 'Mala',
    rating: 4.9,
    reviews: 198,
    metal: 'Thread',
    purity: 'Natural',
    weight: '28 g'
  },
  {
    id: 'm2',
    name: 'Tulsi Mala',
    price: 650,
    image: 'https://gemsmantra.com/cdn/shop/files/TM001_GRAPHIC_fe0ead66-f5fe-4b9c-9e05-fa1fe3374ee3.jpg?width=500',
    hoverImage: 'https://gemsmantra.com/cdn/shop/files/TM001_GRAPHIC_fe0ead66-f5fe-4b9c-9e05-fa1fe3374ee3.jpg?width=500',
    category: 'Mala',
    rating: 4.6,
    reviews: 76,
    metal: 'Thread',
    purity: 'Natural',
    weight: '18 g'
  },


  /* ===================== BRACELETS ===================== */
  // {
  //   id: 'b1',
  //   name: 'Dhan Yog Bracelet (Pyrite)',
  //   price: 1800,
  //   image: 'https://gemsmantra.com/cdn/shop/files/2_21b8c99e-4649-455d-b9b0-40ce5db5c0f0.jpg?width=500',
  //   hoverImage: 'https://gemsmantra.com/cdn/shop/files/2_21b8c99e-4649-455d-b9b0-40ce5db5c0f0.jpg?width=500',
  //   category: 'Bracelets',
  //   rating: 4.7,
  //   reviews: 64,
  //   metal: 'Elastic',
  //   purity: 'Natural',
  //   weight: '22 g'
  // },
  // {
  //   id: 'b2',
  //   name: 'Amethyst Healing Bracelet',
  //   price: 1600,
  //   image: 'https://gemsmantra.com/cdn/shop/files/DSC03458.jpg?width=500',
  //   hoverImage: 'https://gemsmantra.com/cdn/shop/files/DSC03458.jpg?width=500',
  //   category: 'Bracelets',
  //   rating: 4.8,
  //   reviews: 91,
  //   metal: 'Elastic',
  //   purity: 'Natural',
  //   weight: '20 g'
  // }
];
