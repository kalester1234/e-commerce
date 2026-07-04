// TypeScript Types for the Luxury AI E-Commerce Platform

export type UserRole = 'customer' | 'admin';

export interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  title: string; // e.g. 'Home', 'Office'
  street_address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  phone: string | null;
  is_default: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  parent_id: string | null;
  created_at: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  created_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt_text: string | null;
  display_order: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string; // e.g. 'Red / L', 'Carbon Black / 512GB'
  sku: string;
  barcode: string | null;
  price: number | null; // null if uses base product price
  compare_at_price: number | null;
  weight: number | null;
  dimensions: {
    width?: number;
    height?: number;
    depth?: number;
  } | null;
  options: Record<string, string>; // e.g. { color: 'Black', storage: '512GB' }
  stock?: number; // joined from inventory
}

export interface Inventory {
  id: string;
  variant_id: string;
  stock: number;
  low_stock_threshold: number;
  warehouse_name: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  category_id: string | null;
  brand_id: string | null;
  is_featured: boolean;
  is_trending: boolean;
  is_latest: boolean;
  is_best_seller: boolean;
  rating: number;
  reviews_count: number;
  status: 'draft' | 'published';
  created_at: string;
  updated_at: string;
  
  // Relations
  category?: Category;
  brand?: Brand;
  images?: ProductImage[];
  variants?: ProductVariant[];
}

export interface Coupon {
  id: string;
  code: string;
  discount_type: 'percentage' | 'flat' | 'free_shipping';
  discount_value: number;
  min_purchase: number;
  max_discount: number | null;
  expiry_date: string;
  usage_limit: number | null;
  used_count: number;
  created_at: string;
}

export interface CouponUsage {
  id: string;
  coupon_id: string;
  user_id: string;
  order_id: string;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  variant_id: string | null;
  quantity: number;
  price: number;
  
  // Relations
  product?: Product;
  variant?: ProductVariant;
}

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  provider: 'stripe' | 'razorpay' | 'cod';
  transaction_id: string | null;
  status: string;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string | null;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
  subtotal: number;
  tax: number;
  shipping_cost: number;
  discount_amount: number;
  total: number;
  shipping_address: {
    fullName: string;
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  billing_address: {
    fullName: string;
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  } | null;
  payment_method: string;
  payment_status: string;
  tracking_number: string | null;
  created_at: string;
  updated_at: string;
  
  // Relations
  items?: OrderItem[];
  payment?: Payment;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number; // 1 to 5
  title: string | null;
  comment: string | null;
  images: string[];
  is_verified: boolean;
  helpful_votes: number;
  admin_reply: string | null;
  created_at: string;
  
  // Relations
  user?: {
    full_name: string | null;
    avatar_url: string | null;
  };
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  product: Product;
  variant: ProductVariant;
}

export interface SystemLog {
  id: string;
  user_id: string | null;
  action: string;
  details: Record<string, any>;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'order' | 'promotion' | 'alert';
  is_read: boolean;
  created_at: string;
}
