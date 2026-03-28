export interface Product {
  wishlistId?: number;
  slug: any;
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage: string;

  category: string;
  subCategory: string;

  brand?: string;

  clarity?: string;
  color_grade?: string;
  cut?: string;
  shape?: string;
  origin?: string;
  certification?: string;
  treatment?: string;

  rating: number;
  reviews: number;

  isNew?: boolean;
  isBestSeller?: boolean;

  metal: 'Gold' | 'Silver' | 'Thread' | 'Elastic';
  purity: 'Natural' | 'Nepali';
  weight?: string;
}


export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export interface NavSubCategory {
  name: string;
  image: string;
  href?: string;
  color?: string;
}

export interface NavSection {
  title: string;
  items: NavSubCategory[];
}

export interface NavItem {
  label: string;
  href: string;
  // Simple dropdown
  subCategories?: NavSubCategory[];
  // Split-pane mega menu (Sidebar + Grid)
  sections?: NavSection[]; 
  featuredImage?: string;
}

export interface CartItem {
  id: number;                  // ✅ cartId (VERY IMPORTANT)
  productId?: number;          // optional (if backend sends)
  productName: string;

  categoryName: string;

  price: number;
  discount: number;
  finalPrice: number;
  quantity: number;

  image: string;
}

