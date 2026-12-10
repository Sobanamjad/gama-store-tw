export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  salePrice?: number;
  priceMax?: number;
  status: 'in-stock' | 'out-of-stock';
  category: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export interface HeroSlide {
  image: string;
  title?: string;
  subtitle?: string;
}
