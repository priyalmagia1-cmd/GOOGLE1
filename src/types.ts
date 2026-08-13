export type ProductCategory = 'apparel' | 'accessories' | 'bags' | 'drinkware' | 'gifts';

export type GoogleVibe = 'colorful' | 'tech' | 'essentials' | 'gift' | 'trending';

export type ProductBadge = 'NEW DROP' | '🔥 Trending' | '⭐ Best Seller' | 'Limited Drop' | 'Eco Friendly';

export interface Product {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  categoryLabel: string;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  isNewDrop?: boolean;
  isTrending?: boolean;
  isLimitedDrop?: boolean;
  isBestSeller?: boolean;
  vibes: GoogleVibe[];
  colors?: { name: string; hex: string; bgClass?: string }[];
  sizes?: string[];
  inStock: boolean;
  sku: string;
  material?: string;
}

export interface CartItem {
  product: Product;
  selectedColor?: string;
  selectedSize?: string;
  quantity: number;
}

export interface LookBundle {
  id: string;
  title: string;
  tagline: string;
  discountPercent: number;
  image: string;
  products: Product[];
}

export interface GA4Event {
  id: string;
  eventName: 'page_view' | 'view_item' | 'search' | 'select_item' | 'add_to_cart' | 'remove_from_cart' | 'view_cart' | 'begin_checkout' | 'purchase' | 'wishlist_interaction' | 'campaign_cta_click' | 'new_drop_click';
  timestamp: string;
  params: Record<string, any>;
}

export interface NavigationRoute {
  path: string;
  label: string;
  category?: ProductCategory | 'new-drops' | 'all';
}
