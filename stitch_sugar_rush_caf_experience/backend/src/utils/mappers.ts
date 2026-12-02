import {
  AddonOption,
  CustomerRecord,
  GalleryItem,
  MenuCategory,
  OrderRecord,
  OrderStatus,
  PortionOption,
  Product,
  ReservationRecord,
} from '../types/index.js';

type Row = Record<string, unknown>;

export function mapProductRow(row: Row): Product {
  return {
    id: String(row.id),
    name: String(row.name),
    category: String(row.category) as MenuCategory,
    price: Number(row.price),
    originalPrice: row.original_price != null ? Number(row.original_price) : undefined,
    rating: Number(row.rating),
    reviewCount: Number(row.review_count),
    shortDescription: String(row.short_description),
    fullDescription: String(row.full_description),
    image: String(row.image),
    alt: String(row.alt),
    badge: row.badge != null ? String(row.badge) : undefined,
    badgeVariant:
      row.badge_variant != null
        ? (String(row.badge_variant) as Product['badgeVariant'])
        : undefined,
    isVeg: Boolean(row.is_veg),
    isEggless: Boolean(row.is_eggless),
    isBestSeller: Boolean(row.is_best_seller),
    isChefSpecial: Boolean(row.is_chef_special),
    ingredients: String(row.ingredients),
    allergens: String(row.allergens),
    portionOptions: JSON.parse(String(row.portion_options || '[]')) as PortionOption[],
    addons: JSON.parse(String(row.addons || '[]')) as AddonOption[],
  };
}

export function mapOrderRow(row: Row): OrderRecord {
  return {
    id: String(row.id),
    customerId: row.customer_id != null ? String(row.customer_id) : undefined,
    customerName: String(row.customer_name),
    phone: row.phone != null ? String(row.phone) : undefined,
    deliveryAddress: row.delivery_address != null ? String(row.delivery_address) : undefined,
    itemsSummary: String(row.items_summary),
    subtotal: Number(row.subtotal),
    deliveryCharge: Number(row.delivery_charge),
    taxAmount: Number(row.tax_amount),
    discountAmount: Number(row.discount_amount),
    couponCode: row.coupon_code != null ? String(row.coupon_code) : null,
    total: Number(row.total),
    paymentMethod: row.payment_method != null ? String(row.payment_method) : undefined,
    status: String(row.status) as OrderStatus,
    date: String(row.display_date),
  };
}

export function mapReservationRow(row: Row): ReservationRecord {
  return {
    id: String(row.id),
    customerName: String(row.customer_name),
    email: String(row.email),
    phone: String(row.phone),
    guests: String(row.guests),
    date: String(row.date),
    timeSlot: String(row.time_slot),
    specialRequests: row.special_requests != null ? String(row.special_requests) : undefined,
    status: String(row.status) as ReservationRecord['status'],
  };
}

export function mapCustomerRow(
  row: Row,
  stats?: { totalOrders: number; totalSpent: number }
): CustomerRecord {
  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    phone: String(row.phone),
    tier: String(row.tier),
    totalOrders: stats?.totalOrders ?? 0,
    totalSpent: stats?.totalSpent ?? 0,
    addresses: JSON.parse(String(row.addresses || '[]')) as string[],
    avatar: row.avatar != null ? String(row.avatar) : undefined,
    role: row.role === 'admin' ? 'admin' : 'customer',
  };
}

export function mapGalleryRow(row: Row): GalleryItem {
  return {
    id: String(row.id),
    category: String(row.category) as GalleryItem['category'],
    title: String(row.title),
    subtitle: String(row.subtitle),
    image: String(row.image),
    alt: String(row.alt),
    heightClass: String(row.height_class),
  };
}
