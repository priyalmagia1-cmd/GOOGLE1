import { Product, LookBundle } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'google-drop-hoodie-2026',
    name: 'Google Four-Color Minimalist Hoodie',
    subtitle: 'Google Gear Drop 2026 Edition',
    price: 68.00,
    originalPrice: 78.00,
    category: 'apparel',
    categoryLabel: 'Apparel',
    rating: 4.9,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Crafted from 100% organic heavy fleece cotton, featuring subtle embroidered Google four-color bar accents on the left wrist and a modern drop-shoulder silhouette.',
    features: [
      '100% Heavyweight Organic Fleece (380 GSM)',
      'Subtle Google signature micro-embroidered emblem',
      'Double-lined hood with brushed interior',
      'Pre-shrunk fabric for long-lasting fit',
      'Ethically crafted in certified fair-wage facilities'
    ],
    isNewDrop: true,
    isTrending: true,
    isLimitedDrop: true,
    vibes: ['tech', 'essentials', 'trending'],
    colors: [
      { name: 'Heather Charcoal', hex: '#202124', bgClass: 'bg-zinc-800' },
      { name: 'Pure White', hex: '#FFFFFF', bgClass: 'bg-white border border-gray-300' },
      { name: 'Google Blue', hex: '#4285F4', bgClass: 'bg-[#4285F4]' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    inStock: true,
    sku: 'GGD-APP-001',
    material: '100% Heavyweight Organic Cotton'
  },
  {
    id: 'google-chrome-dad-hat',
    name: 'Google Heritage Low-Profile Dad Cap',
    subtitle: 'Classic Embroidered Cap',
    price: 28.00,
    category: 'accessories',
    categoryLabel: 'Accessories',
    rating: 4.8,
    reviewCount: 98,
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1521369984125-650a00468022?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Soft washed cotton cap with an adjustable brass buckle strap and discreet classic Google wordmark on the side.',
    features: [
      '100% Washed Twill Cotton',
      'Adjustable antiqued brass strap closure',
      'Unstructured 6-panel design',
      'Moisture-wicking internal sweatband'
    ],
    isNewDrop: true,
    isBestSeller: true,
    vibes: ['colorful', 'essentials', 'trending'],
    colors: [
      { name: 'Midnight Blue', hex: '#1A73E8', bgClass: 'bg-[#1A73E8]' },
      { name: 'Sandstone Beige', hex: '#F1F3F4', bgClass: 'bg-stone-200' },
      { name: 'Matte Black', hex: '#202124', bgClass: 'bg-zinc-900' }
    ],
    sizes: ['One Size Fits All'],
    inStock: true,
    sku: 'GGD-ACC-002',
    material: '100% Cotton Twill'
  },
  {
    id: 'google-commuter-backpack',
    name: 'Google Tech Commuter Rolltop Backpack',
    subtitle: 'Water-Resistant Everyday Carry',
    price: 98.00,
    originalPrice: 115.00,
    category: 'bags',
    categoryLabel: 'Bags',
    rating: 4.95,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Designed for laptop, tablet, chargers, and daily gear. Features dedicated padded 16" laptop sleeve, magnetic rolltop closure, and ergonomic air-mesh back panel.',
    features: [
      'Weatherproof recycled CORDURA® fabric',
      'Padded quick-access 16" laptop compartment',
      'Integrated luggage pass-through strap',
      'Discreet anti-theft passport pocket',
      'Reflective Google color accents for night visibility'
    ],
    isNewDrop: true,
    isTrending: true,
    vibes: ['tech', 'essentials'],
    colors: [
      { name: 'Slate Gray', hex: '#3C4043', bgClass: 'bg-zinc-700' },
      { name: 'Stealth Black', hex: '#202124', bgClass: 'bg-black' }
    ],
    sizes: ['22 Liter Capacity'],
    inStock: true,
    sku: 'GGD-BAG-003',
    material: 'Recycled 900D Nylon'
  },
  {
    id: 'google-insulated-tumbler',
    name: 'Google Vacuum Stainless Steel Tumbler (24oz)',
    subtitle: 'Keep Cold 24hrs / Hot 12hrs',
    price: 34.00,
    category: 'drinkware',
    categoryLabel: 'Drinkware',
    rating: 4.9,
    reviewCount: 312,
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Double-wall vacuum insulated stainless steel water bottle with leak-proof flip lid, silicone carry loop, and durable powder-coated finish in iconic Google hues.',
    features: [
      '18/8 Pro-Grade Stainless Steel',
      'BPA-Free & Phthalate-Free',
      'Sweat-proof powder-coated exterior',
      'Fits in standard vehicle cupholders'
    ],
    isNewDrop: true,
    isBestSeller: true,
    vibes: ['colorful', 'essentials', 'gift'],
    colors: [
      { name: 'Google Green', hex: '#34A853', bgClass: 'bg-[#34A853]' },
      { name: 'Google Yellow', hex: '#FBBC05', bgClass: 'bg-[#FBBC05]' },
      { name: 'Pure Chalk', hex: '#FFFFFF', bgClass: 'bg-white border border-gray-300' }
    ],
    sizes: ['24 oz / 710 ml'],
    inStock: true,
    sku: 'GGD-DRK-004',
    material: '18/8 Stainless Steel'
  },
  {
    id: 'google-android-pin-set',
    name: 'Google Enamel Pin Collector Box (Set of 6)',
    subtitle: 'Limited Edition Pins',
    price: 24.00,
    category: 'gifts',
    categoryLabel: 'Gifts',
    rating: 5.0,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Premium zinc alloy hard enamel pin set featuring classic Android Bot, Chrome Icon, Google Tensor Chip, Search Bar, Google Maps Pin, and Gear Drop 2026 Badge.',
    features: [
      'Includes 6 die-cast enamel pins',
      'Double rubber clutch backs',
      'Includes custom presentation tin box',
      'High-gloss gold & chrome plating'
    ],
    isNewDrop: true,
    isLimitedDrop: true,
    vibes: ['gift', 'colorful', 'tech'],
    colors: [
      { name: 'Multi-Color Pack', hex: '#4285F4', bgClass: 'bg-gradient-to-r from-blue-500 via-red-500 to-green-500' }
    ],
    sizes: ['One Size Set'],
    inStock: true,
    sku: 'GGD-GFT-005',
    material: 'Hard Enamel & Zinc Alloy'
  },
  {
    id: 'google-minimalist-desk-mat',
    name: 'Google Architectural Desk Pad & Mouse Mat',
    subtitle: 'Vegan Leather & Felt Dual-Sided',
    price: 36.00,
    category: 'accessories',
    categoryLabel: 'Accessories',
    rating: 4.85,
    reviewCount: 175,
    images: [
      'https://images.unsplash.com/photo-1616440342855-46f90d1f7c39?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Dual-sided desk mat with smooth vegan leather surface on one side and cozy recycled merino wool felt on the reverse. Provides superior precision tracking for all mice.',
    features: [
      'Generous 90cm x 40cm workspace surface',
      'Water-repellent anti-stain treatment',
      'Non-slip grip backing',
      'Subtle debossed Google logo'
    ],
    isNewDrop: false,
    isTrending: true,
    vibes: ['tech', 'essentials', 'gift'],
    colors: [
      { name: 'Fog Gray / Felt', hex: '#E8EAED', bgClass: 'bg-slate-200' },
      { name: 'Obsidian Black', hex: '#202124', bgClass: 'bg-zinc-900' }
    ],
    sizes: ['90 x 40 cm'],
    inStock: true,
    sku: 'GGD-ACC-006',
    material: 'Vegan Leather & Recycled Felt'
  },
  {
    id: 'google-oversized-tee',
    name: 'Google Tensor Architectural Heavyweight Tee',
    subtitle: 'Relaxed Fit 260 GSM',
    price: 38.00,
    category: 'apparel',
    categoryLabel: 'Apparel',
    rating: 4.7,
    reviewCount: 120,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Structured thick jersey tee with ribbed collar and minimal tonal Google logo print at center chest. Premium relaxed streetwear cut.',
    features: [
      '100% Combed Ring-Spun Cotton (260 GSM)',
      'Reinforced neckband & twin-needle hem',
      'High density puff-printed detailing',
      'Breathable and ultra-soft'
    ],
    isNewDrop: false,
    isTrending: true,
    vibes: ['colorful', 'essentials'],
    colors: [
      { name: 'Crisp White', hex: '#FFFFFF', bgClass: 'bg-white border border-gray-300' },
      { name: 'Google Red', hex: '#EA4335', bgClass: 'bg-[#EA4335]' },
      { name: 'Charcoal Gray', hex: '#3C4043', bgClass: 'bg-zinc-700' }
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    inStock: true,
    sku: 'GGD-APP-007',
    material: '100% Cotton'
  },
  {
    id: 'google-tech-pouch-organizer',
    name: 'Google Cable & Tech Accessories Pouch',
    subtitle: 'Compact Desk & Travel Sleeve',
    price: 32.00,
    category: 'bags',
    categoryLabel: 'Bags',
    rating: 4.9,
    reviewCount: 160,
    images: [
      'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Origami-style interior pocket arrangement keeps chargers, power banks, SSDs, dongles, and stylus pens separated and tangle-free.',
    features: [
      'Weather-resistant woven shell',
      'YKK AquaGuard weatherproof zippers',
      'Elastic cord retention slots',
      'Lightweight 180g design'
    ],
    isNewDrop: false,
    isBestSeller: true,
    vibes: ['tech', 'essentials', 'gift'],
    colors: [
      { name: 'Storm Gray', hex: '#5F6368', bgClass: 'bg-zinc-600' },
      { name: 'Navy Blue', hex: '#1A73E8', bgClass: 'bg-[#1A73E8]' }
    ],
    sizes: ['Standard Size'],
    inStock: true,
    sku: 'GGD-BAG-008',
    material: 'Recycled Poly-Canvas'
  },
  {
    id: 'google-ceramic-mug-set',
    name: 'Google Matte Ceramic Coffee Mug (16oz)',
    subtitle: 'Minimalist Daily Brewer',
    price: 22.00,
    category: 'drinkware',
    categoryLabel: 'Drinkware',
    rating: 4.88,
    reviewCount: 230,
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Heavyweight matte ceramic coffee mug with ergonomic square handle and smooth glazed interior. Dishwasher and microwave safe.',
    features: [
      '16oz large capacity stoneware',
      'Lead-free matte finish glaze',
      'Dishwasher & microwave safe',
      'Comes in recycled Kraft box'
    ],
    isNewDrop: false,
    isTrending: false,
    vibes: ['gift', 'essentials'],
    colors: [
      { name: 'Matte White', hex: '#FAFAFA', bgClass: 'bg-gray-100 border' },
      { name: 'Charcoal Black', hex: '#202124', bgClass: 'bg-zinc-900' }
    ],
    sizes: ['16 oz'],
    inStock: true,
    sku: 'GGD-DRK-009',
    material: 'High-fire Ceramic'
  },
  {
    id: 'google-canvas-tote-bag',
    name: 'Google Heavy Canvas Everyday Tote',
    subtitle: 'Organic Cotton Shopper',
    price: 26.00,
    category: 'bags',
    categoryLabel: 'Bags',
    rating: 4.75,
    reviewCount: 110,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Heavyweight 16oz unbleached organic canvas tote bag with reinforced shoulder straps and internal zipped key/phone pocket.',
    features: [
      '100% Organic Canvas (16oz)',
      'Internal zippered valuables pouch',
      'Reinforced stress points',
      'Fits 16" MacBook Pro comfortably'
    ],
    isNewDrop: false,
    isTrending: false,
    vibes: ['colorful', 'essentials', 'gift'],
    colors: [
      { name: 'Natural Ecru', hex: '#F8F9FA', bgClass: 'bg-amber-50 border' }
    ],
    sizes: ['18 x 15 x 5 inches'],
    inStock: true,
    sku: 'GGD-BAG-010',
    material: '100% Organic Canvas'
  },
  {
    id: 'google-wireless-charging-pad',
    name: 'Google Qi Fast Wireless Charging Stand',
    subtitle: '15W Fabric Wrapped Charger',
    price: 45.00,
    category: 'accessories',
    categoryLabel: 'Accessories',
    rating: 4.92,
    reviewCount: 184,
    images: [
      'https://images.unsplash.com/photo-1622445268121-231d2586716a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Tactile woven fabric charging pad with fast 15W Qi wireless output, non-slip base, LED charging indicator, and USB-C braided cable included.',
    features: [
      'Fast 15W Qi wireless charging',
      'Premium recycled fabric finish',
      'Overheat & foreign object protection',
      'Includes 1.5m braided USB-C cable'
    ],
    isNewDrop: true,
    isTrending: true,
    vibes: ['tech', 'gift'],
    colors: [
      { name: 'Chalk White', hex: '#F1F3F4', bgClass: 'bg-stone-100 border' },
      { name: 'Charcoal Black', hex: '#202124', bgClass: 'bg-zinc-800' }
    ],
    sizes: ['15W Universal'],
    inStock: true,
    sku: 'GGD-ACC-011',
    material: 'Recycled Fabric & Aluminum'
  },
  {
    id: 'google-limited-bomber-jacket',
    name: 'Google Tensor Edition Tech Bomber Jacket',
    subtitle: 'Limited Drop - 500 Pieces Worldwide',
    price: 148.00,
    originalPrice: 165.00,
    category: 'apparel',
    categoryLabel: 'Apparel',
    rating: 5.0,
    reviewCount: 46,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Satin finish flight jacket featuring custom Google internal lining map, sleeve utility zip pocket, and removable Velcro Google Tensor sleeve patch.',
    features: [
      'Water-resistant flight nylon exterior',
      'Numbered limited edition leather hang tag',
      'Custom Google subtle colorway ribbing',
      'Interior tablet storage pocket'
    ],
    isNewDrop: true,
    isLimitedDrop: true,
    vibes: ['tech', 'trending'],
    colors: [
      { name: 'Deep Space Olive', hex: '#3C4043', bgClass: 'bg-zinc-800' },
      { name: 'Obsidian Black', hex: '#202124', bgClass: 'bg-black' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    sku: 'GGD-APP-012',
    material: 'Satin Nylon & Quilted Satin'
  }
];

export const LOOK_BUNDLES: LookBundle[] = [
  {
    id: 'everyday-commuter-look',
    title: 'The Google Commuter Look',
    tagline: 'Tee + Cap + Rolltop Backpack',
    discountPercent: 15,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1000&q=80',
    products: [
      PRODUCTS[6], // Oversized Tee ($38)
      PRODUCTS[1], // Heritage Cap ($28)
      PRODUCTS[2]  // Commuter Backpack ($98)
    ]
  },
  {
    id: 'desk-setup-look',
    title: 'The Minimal Desk Bundle',
    tagline: 'Desk Mat + Ceramic Mug + Wireless Charger',
    discountPercent: 20,
    image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=1000&q=80',
    products: [
      PRODUCTS[5], // Desk Mat ($36)
      PRODUCTS[8], // Ceramic Mug ($22)
      PRODUCTS[10] // Wireless Charger ($45)
    ]
  }
];
