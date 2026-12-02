export type MenuCategory =
  | 'Cakes'
  | 'Cupcakes'
  | 'Waffles'
  | 'Pancakes'
  | 'Donuts'
  | 'Ice Cream'
  | 'Milkshakes'
  | 'Coffee & Beverages'
  | 'Pastries';

export interface PortionOption {
  label: string;
  price: number;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  fullDescription: string;
  image: string;
  alt: string;
  badge?: string;
  badgeVariant?: 'primary' | 'peach' | 'tertiary';
  isVeg: boolean;
  isEggless?: boolean;
  isBestSeller?: boolean;
  isChefSpecial?: boolean;
  ingredients: string;
  allergens: string;
  portionOptions: PortionOption[];
  addons: AddonOption[];
}

export type OrderStatus = 'Baking' | 'Out for Delivery' | 'Delivered';

export interface OrderRecord {
  id: string;
  customerId?: string;
  customerName: string;
  phone?: string;
  deliveryAddress?: string;
  itemsSummary: string;
  subtotal: number;
  deliveryCharge: number;
  taxAmount: number;
  discountAmount: number;
  couponCode?: string | null;
  total: number;
  paymentMethod?: string;
  status: OrderStatus;
  date: string;
}

export interface ReservationRecord {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  timeSlot: string;
  specialRequests?: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: string;
  totalOrders: number;
  totalSpent: number;
  addresses: string[];
  avatar?: string;
  role?: 'customer' | 'admin';
}

export interface GalleryItem {
  id: string;
  category: 'cakes' | 'waffles' | 'drinks' | 'interiors' | 'bts';
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  heightClass: string;
}
