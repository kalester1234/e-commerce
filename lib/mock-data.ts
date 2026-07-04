// Mock Data and Local Storage Database Layer for Local testing
import { Product, Category, Brand, Review, Order, Coupon, Profile } from '../types';

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Serums',
    slug: 'serums',
    description: 'Targeted botanical treatments to balance, hydrate, and brighten.',
    image_url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    parent_id: null,
    created_at: new Date().toISOString()
  },
  {
    id: 'cat-2',
    name: 'Elixirs',
    slug: 'elixirs',
    description: 'Active nutrient blends for intensive cellular recovery.',
    image_url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80',
    parent_id: null,
    created_at: new Date().toISOString()
  },
  {
    id: 'cat-3',
    name: 'Balms',
    slug: 'balms',
    description: 'Rich barrier repair creams and soothing skin balms.',
    image_url: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80',
    parent_id: null,
    created_at: new Date().toISOString()
  }
];

export const MOCK_BRANDS: Brand[] = [
  {
    id: 'b-1',
    name: 'Aurora Botanical',
    slug: 'aurora-botanical',
    description: 'Bridging the gap between organic botanical science and modern sanctuary aesthetics.',
    logo_url: '/logoo.png',
    created_at: new Date().toISOString()
  }
];

const BASE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Luminous Renewal Serum',
    slug: 'luminous-renewal-serum',
    description: 'A potent blend of botanical squalane and rosehip to restore natural radiance.',
    price: 85.00,
    compare_at_price: 95.00,
    category_id: 'cat-1',
    brand_id: 'b-1',
    is_featured: true,
    is_trending: true,
    is_latest: false,
    is_best_seller: true,
    rating: 5.00,
    reviews_count: 124,
    status: 'published',
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-1-1', product_id: 'prod-1', url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80', alt_text: 'Luminous Renewal Serum dropper bottle', display_order: 1 }
    ],
    variants: [
      { id: 'var-1-1', product_id: 'prod-1', name: '30 ml', sku: 'AUR-LRS-30', barcode: '8600101001', price: 85.00, compare_at_price: 95.00, weight: 0.12, dimensions: { width: 3, height: 8, depth: 3 }, options: { size: '30 ml' }, stock: 64 },
      { id: 'var-1-2', product_id: 'prod-1', name: '50 ml', sku: 'AUR-LRS-50', barcode: '8600101002', price: 125.00, compare_at_price: null, weight: 0.18, dimensions: { width: 4, height: 10, depth: 4 }, options: { size: '50 ml' }, stock: 45 }
    ]
  },
  {
    id: 'prod-2',
    name: 'Deep Hydration Balm',
    slug: 'deep-hydration-balm',
    description: 'Intense overnight moisture barrier repair with blue tansy and essential botanical lipids.',
    price: 60.00,
    compare_at_price: null,
    category_id: 'cat-3',
    brand_id: 'b-1',
    is_featured: true,
    is_trending: true,
    is_latest: false,
    is_best_seller: false,
    rating: 5.00,
    reviews_count: 89,
    status: 'published',
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-2-1', product_id: 'prod-2', url: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80', alt_text: 'Deep Hydration Balm Jar', display_order: 1 }
    ],
    variants: [
      { id: 'var-2-1', product_id: 'prod-2', name: '60g', sku: 'AUR-DHB-60', barcode: '8600101003', price: 60.00, compare_at_price: null, weight: 0.20, dimensions: { width: 6, height: 6, depth: 5 }, options: { size: '60g' }, stock: 88 }
    ]
  },
  {
    id: 'prod-3',
    name: 'Awakening Mist',
    slug: 'awakening-mist',
    description: 'A refreshing morning essence to tone and prep skin for the day ahead.',
    price: 45.00,
    compare_at_price: 50.00,
    category_id: 'cat-2',
    brand_id: 'b-1',
    is_featured: true,
    is_trending: true,
    is_latest: true,
    is_best_seller: false,
    rating: 5.00,
    reviews_count: 22,
    status: 'published',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-3-1', product_id: 'prod-3', url: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80', alt_text: 'Awakening Mist Spray Bottle', display_order: 1 }
    ],
    variants: [
      { id: 'var-3-1', product_id: 'prod-3', name: '100ml', sku: 'AUR-AWM-100', barcode: '8600101005', price: 45.00, compare_at_price: 50.00, weight: 0.22, dimensions: { width: 4, height: 12, depth: 4 }, options: { size: '100ml' }, stock: 95 }
    ]
  },
  {
    id: 'prod-4',
    name: 'Restorative Night Elixir',
    slug: 'restorative-night-elixir',
    description: 'Cellular renewal complex with rare botanical extracts for mature skin.',
    price: 110.00,
    compare_at_price: null,
    category_id: 'cat-2',
    brand_id: 'b-1',
    is_featured: true,
    is_trending: true,
    is_latest: false,
    is_best_seller: false,
    rating: 5.00,
    reviews_count: 56,
    status: 'published',
    created_at: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-4-1', product_id: 'prod-4', url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80', alt_text: 'Restorative Night Elixir Bottle', display_order: 1 }
    ],
    variants: [
      { id: 'var-4-1', product_id: 'prod-4', name: '30ml', sku: 'AUR-RNE-30', barcode: '8600101007', price: 110.00, compare_at_price: null, weight: 0.12, dimensions: { width: 3, height: 8, depth: 3 }, options: { size: '30ml' }, stock: 32 }
    ]
  },
  {
    id: 'prod-5',
    name: 'Luminous Vitality Serum',
    slug: 'luminous-vitality-serum',
    description: 'A potent botanical blend designed to restore your skin\'s natural radiance. Crafted with cold-pressed organic extracts to deeply hydrate and protect against environmental stressors.',
    price: 85.00,
    compare_at_price: 95.00,
    category_id: 'cat-1',
    brand_id: 'b-1',
    is_featured: true,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 5.00,
    reviews_count: 128,
    status: 'published',
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-5-1', product_id: 'prod-5', url: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80', alt_text: 'Luminous Vitality Serum Dropper Bottle', display_order: 1 },
      { id: 'img-5-2', product_id: 'prod-5', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80', alt_text: 'Leaf droplet close-up', display_order: 2 },
      { id: 'img-5-3', product_id: 'prod-5', url: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=400&q=80', alt_text: 'Bathroom tray display', display_order: 3 }
    ],
    variants: [
      { id: 'var-5-1', product_id: 'prod-5', name: '30 ml', sku: 'AUR-LVS-30', barcode: '8600101009', price: 85.00, compare_at_price: 95.00, weight: 0.12, dimensions: { width: 3, height: 8, depth: 3 }, options: { size: '30 ml' }, stock: 50 },
      { id: 'var-5-2', product_id: 'prod-5', name: '50 ml', sku: 'AUR-LVS-50', barcode: '8600101010', price: 125.00, compare_at_price: null, weight: 0.18, dimensions: { width: 4, height: 10, depth: 4 }, options: { size: '50 ml' }, stock: 35 }
    ]
  },
  {
    id: 'prod-6',
    name: 'Vitality Radiance Serum',
    slug: 'vitality-radiance-serum',
    description: 'A specialized botanical serum designed to elevate your skin radiance.',
    price: 85.00,
    compare_at_price: null,
    category_id: 'cat-1',
    brand_id: 'b-1',
    is_featured: false,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 5.00,
    reviews_count: 124,
    status: 'published',
    created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-6-1', product_id: 'prod-6', url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80', alt_text: 'Vitality Radiance Serum', display_order: 1 }
    ],
    variants: [
      { id: 'var-6-1', product_id: 'prod-6', name: '30 ml', sku: 'AUR-VRS-30', barcode: '8600101011', price: 85.00, compare_at_price: null, weight: 0.12, dimensions: { width: 3, height: 8, depth: 3 }, options: { size: '30 ml' }, stock: 40 }
    ]
  },
  {
    id: 'prod-7',
    name: 'Restorative Night Cream',
    slug: 'restorative-night-cream',
    description: 'Overnight recovery cream enriched with Jasmine & Aloe to repair and smooth the skin.',
    price: 120.00,
    compare_at_price: 135.00,
    category_id: 'cat-3',
    brand_id: 'b-1',
    is_featured: false,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 5.00,
    reviews_count: 56,
    status: 'published',
    created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-7-1', product_id: 'prod-7', url: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80', alt_text: 'Restorative Night Cream Jar', display_order: 1 }
    ],
    variants: [
      { id: 'var-7-1', product_id: 'prod-7', name: '50ml', sku: 'AUR-RNC-50', barcode: '8600101013', price: 120.00, compare_at_price: 135.00, weight: 0.18, dimensions: { width: 5, height: 5, depth: 5 }, options: { size: '50ml' }, stock: 30 }
    ]
  },
  {
    id: 'prod-8',
    name: 'Golden Glow Oil',
    slug: 'golden-glow-oil',
    description: 'Deeply nourishing dry body and face oil for a radiant finish.',
    price: 45.00,
    compare_at_price: null,
    category_id: 'cat-2',
    brand_id: 'b-1',
    is_featured: false,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 4.90,
    reviews_count: 42,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-8-1', product_id: 'prod-8', url: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80', alt_text: 'Golden Glow Oil', display_order: 1 }
    ],
    variants: [
      { id: 'var-8-1', product_id: 'prod-8', name: '30ml', sku: 'AUR-GGO-30', barcode: '8600101015', price: 45.00, compare_at_price: null, weight: 0.10, dimensions: null, options: { size: '30ml' }, stock: 60 }
    ]
  },
  {
    id: 'prod-9',
    name: 'Clarifying Toner',
    slug: 'clarifying-toner',
    description: 'A mild balancing toner to prep skin and tighten pores.',
    price: 38.00,
    compare_at_price: null,
    category_id: 'cat-1',
    brand_id: 'b-1',
    is_featured: false,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 4.80,
    reviews_count: 18,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-9-1', product_id: 'prod-9', url: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80', alt_text: 'Clarifying Toner Bottle', display_order: 1 }
    ],
    variants: [
      { id: 'var-9-1', product_id: 'prod-9', name: '150ml', sku: 'AUR-CLT-150', barcode: '8600101017', price: 38.00, compare_at_price: null, weight: 0.28, dimensions: null, options: { size: '150ml' }, stock: 70 }
    ]
  },
  {
    id: 'prod-10',
    name: 'Purifying Clay Mask',
    slug: 'purifying-clay-mask',
    description: 'Deep pore cleansing mask with mineral-rich clay.',
    price: 45.00,
    compare_at_price: null,
    category_id: 'cat-3',
    brand_id: 'b-1',
    is_featured: false,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 4.95,
    reviews_count: 67,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-10-1', product_id: 'prod-10', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80', alt_text: 'Purifying Clay Mask Jar', display_order: 1 }
    ],
    variants: [
      { id: 'var-10-1', product_id: 'prod-10', name: '50ml', sku: 'AUR-PCM-50', barcode: '8600101019', price: 45.00, compare_at_price: null, weight: 0.15, dimensions: null, options: { size: '50ml' }, stock: 55 }
    ]
  },
  {
    id: 'prod-11',
    name: 'Hydration Mist',
    slug: 'hydration-mist',
    description: 'A burst of hydration with organic aloe and chamomile.',
    price: 32.00,
    compare_at_price: null,
    category_id: 'cat-2',
    brand_id: 'b-1',
    is_featured: false,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 4.75,
    reviews_count: 15,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-11-1', product_id: 'prod-11', url: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80', alt_text: 'Hydration Mist Spray', display_order: 1 }
    ],
    variants: [
      { id: 'var-11-1', product_id: 'prod-11', name: '100ml', sku: 'AUR-HDM-100', barcode: '8600101021', price: 32.00, compare_at_price: null, weight: 0.20, dimensions: null, options: { size: '100ml' }, stock: 80 }
    ]
  },
  {
    id: 'prod-12',
    name: 'Nourishing Body Oil',
    slug: 'nourishing-body-oil',
    description: 'A botanical body oil blend to lock in deep hydration.',
    price: 58.00,
    compare_at_price: null,
    category_id: 'cat-2',
    brand_id: 'b-1',
    is_featured: false,
    is_trending: false,
    is_latest: false,
    is_best_seller: false,
    rating: 4.90,
    reviews_count: 31,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      { id: 'img-12-1', product_id: 'prod-12', url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80', alt_text: 'Nourishing Body Oil Bottle', display_order: 1 }
    ],
    variants: [
      { id: 'var-12-1', product_id: 'prod-12', name: '120ml', sku: 'AUR-NBO-120', barcode: '8600101023', price: 58.00, compare_at_price: null, weight: 0.26, dimensions: null, options: { size: '120ml' }, stock: 42 }
    ]
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    product_id: 'prod-5',
    user_id: 'user-1',
    rating: 5,
    title: 'Transformative results',
    comment: 'Absolutely transformative. My skin has never looked more radiant and feels deeply hydrated all day long.',
    images: [],
    is_verified: true,
    helpful_votes: 56,
    admin_reply: 'Thank you for making us a part of your daily routine. We are delighted you love the results!',
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    user: { full_name: 'Elena R.', avatar_url: null }
  },
  {
    id: 'rev-2',
    product_id: 'prod-5',
    user_id: 'user-2',
    rating: 5,
    title: 'Beautiful texture',
    comment: 'The texture is beautiful and it absorbs instantly. A must-have in my morning wellness routine.',
    images: [],
    is_verified: true,
    helpful_votes: 38,
    admin_reply: 'We are so happy to hear that! The lightweight hydration is exactly what we designed the Luminous Vitality Serum for.',
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    user: { full_name: 'Michael T.', avatar_url: null }
  }
];

export const MOCK_COUPONS: Coupon[] = [
  {
    id: 'cp-1',
    code: 'LUXURY10',
    discount_type: 'percentage',
    discount_value: 10,
    min_purchase: 100.00,
    max_discount: 100.00,
    expiry_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    usage_limit: 100,
    used_count: 5,
    created_at: new Date().toISOString()
  },
  {
    id: 'cp-2',
    code: 'WELCOME50',
    discount_type: 'flat',
    discount_value: 50,
    min_purchase: 300.00,
    max_discount: null,
    expiry_date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    usage_limit: 500,
    used_count: 14,
    created_at: new Date().toISOString()
  },
  {
    id: 'cp-3',
    code: 'FREESHIP',
    discount_type: 'free_shipping',
    discount_value: 0,
    min_purchase: 0.00,
    max_discount: null,
    expiry_date: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
    usage_limit: null,
    used_count: 82,
    created_at: new Date().toISOString()
  }
];

export const MOCK_ADMIN: Profile = {
  id: 'usr-admin',
  full_name: 'Admin Director',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  role: 'admin',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export const MOCK_CUSTOMER: Profile = {
  id: 'usr-customer',
  full_name: 'Sarah Chen',
  avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  role: 'customer',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

// LocalStorage Database helper
class LocalStoreDB {
  private isClient = typeof window !== 'undefined';

  private getItem<T>(key: string, defaultValue: T): T {
    if (!this.isClient) return defaultValue;
    const data = localStorage.getItem(key);
    if (!data) return defaultValue;
    try {
      return JSON.parse(data);
    } catch {
      return defaultValue;
    }
  }

  private setItem<T>(key: string, value: T): void {
    if (!this.isClient) return;
    localStorage.setItem(key, JSON.stringify(value));
  }

  getProducts(): Product[] {
    const products = this.getItem<Product[]>('db_products', BASE_PRODUCTS);
    // Enrich with Category and Brand objects
    return products.map(p => ({
      ...p,
      category: MOCK_CATEGORIES.find(c => c.id === p.category_id),
      brand: MOCK_BRANDS.find(b => b.id === p.brand_id)
    }));
  }

  getProductBySlug(slug: string): Product | undefined {
    const products = this.getProducts();
    return products.find(p => p.slug === slug);
  }

  addProduct(product: Partial<Product>): Product {
    const products = this.getItem<Product[]>('db_products', BASE_PRODUCTS);
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: product.name || 'New Product',
      slug: product.slug || `new-product-${Date.now()}`,
      description: product.description || '',
      price: product.price || 0,
      compare_at_price: product.compare_at_price || null,
      category_id: product.category_id || MOCK_CATEGORIES[0].id,
      brand_id: product.brand_id || MOCK_BRANDS[0].id,
      is_featured: product.is_featured || false,
      is_trending: product.is_trending || false,
      is_latest: product.is_latest || true,
      is_best_seller: product.is_best_seller || false,
      rating: 0,
      reviews_count: 0,
      status: product.status || 'published',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      images: product.images || [{ id: `img-${Date.now()}`, product_id: '', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', alt_text: 'Placeholder', display_order: 1 }],
      variants: product.variants || [{ id: `var-${Date.now()}`, product_id: '', name: 'Standard', sku: `SKU-${Date.now()}`, barcode: '', price: product.price || 0, compare_at_price: null, weight: 0.5, dimensions: null, options: {}, stock: 10 }]
    };
    newProduct.images = newProduct.images?.map(img => ({ ...img, product_id: newProduct.id }));
    newProduct.variants = newProduct.variants?.map(v => ({ ...v, product_id: newProduct.id }));
    
    products.unshift(newProduct);
    this.setItem('db_products', products);
    return newProduct;
  }

  updateProduct(id: string, updated: Partial<Product>): Product {
    const products = this.getItem<Product[]>('db_products', BASE_PRODUCTS);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    const updatedProd = { ...products[index], ...updated, updated_at: new Date().toISOString() } as Product;
    products[index] = updatedProd;
    this.setItem('db_products', products);
    return updatedProd;
  }

  deleteProduct(id: string): void {
    const products = this.getItem<Product[]>('db_products', BASE_PRODUCTS);
    const filtered = products.filter(p => p.id !== id);
    this.setItem('db_products', filtered);
  }

  getReviews(productId?: string): Review[] {
    const reviews = this.getItem<Review[]>('db_reviews', MOCK_REVIEWS);
    if (productId) {
      return reviews.filter(r => r.product_id === productId);
    }
    return reviews;
  }

  addReview(review: Omit<Review, 'id' | 'created_at' | 'helpful_votes' | 'admin_reply'>): Review {
    const reviews = this.getItem<Review[]>('db_reviews', MOCK_REVIEWS);
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      helpful_votes: 0,
      admin_reply: null,
      created_at: new Date().toISOString()
    };
    reviews.unshift(newReview);
    this.setItem('db_reviews', reviews);
    
    // Update product rating and reviews count
    const products = this.getItem<Product[]>('db_products', BASE_PRODUCTS);
    const pIndex = products.findIndex(p => p.id === review.product_id);
    if (pIndex !== -1) {
      const prodReviews = reviews.filter(r => r.product_id === review.product_id);
      const avgRating = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
      products[pIndex].rating = parseFloat(avgRating.toFixed(2));
      products[pIndex].reviews_count = prodReviews.length;
      this.setItem('db_products', products);
    }

    return newReview;
  }

  adminReplyToReview(reviewId: string, reply: string): Review {
    const reviews = this.getItem<Review[]>('db_reviews', MOCK_REVIEWS);
    const index = reviews.findIndex(r => r.id === reviewId);
    if (index === -1) throw new Error('Review not found');
    reviews[index].admin_reply = reply;
    this.setItem('db_reviews', reviews);
    return reviews[index];
  }

  getOrders(): Order[] {
    return this.getItem<Order[]>('db_orders', []);
  }

  createOrder(orderData: Omit<Order, 'id' | 'created_at' | 'updated_at' | 'status' | 'tracking_number'>): Order {
    const orders = this.getOrders();
    const newOrder: Order = {
      ...orderData,
      id: `order-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'pending',
      tracking_number: `TRK${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    orders.unshift(newOrder);
    this.setItem('db_orders', orders);

    // Update variant stocks
    const products = this.getItem<Product[]>('db_products', BASE_PRODUCTS);
    newOrder.items?.forEach(item => {
      products.forEach(p => {
        if (p.id === item.product_id) {
          p.variants?.forEach(v => {
            if (v.id === item.variant_id && v.stock !== undefined) {
              v.stock = Math.max(0, v.stock - item.quantity);
            }
          });
        }
      });
    });
    this.setItem('db_products', products);

    return newOrder;
  }

  updateOrderStatus(orderId: string, status: Order['status'], paymentStatus?: string): Order {
    const orders = this.getItem<Order[]>('db_orders', []);
    const index = orders.findIndex(o => o.id === orderId);
    if (index === -1) throw new Error('Order not found');
    orders[index].status = status;
    if (paymentStatus) {
      orders[index].payment_status = paymentStatus;
    }
    orders[index].updated_at = new Date().toISOString();
    this.setItem('db_orders', orders);
    return orders[index];
  }

  getCoupons(): Coupon[] {
    return this.getItem<Coupon[]>('db_coupons', MOCK_COUPONS);
  }

  validateCoupon(code: string, subtotal: number): { valid: boolean; discount: number; type: string; coupon?: Coupon; error?: string } {
    const coupons = this.getCoupons();
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    
    if (!coupon) {
      return { valid: false, discount: 0, type: '', error: 'Coupon code not found' };
    }
    
    if (new Date(coupon.expiry_date) < new Date()) {
      return { valid: false, discount: 0, type: '', error: 'Coupon has expired' };
    }
    
    if (coupon.usage_limit !== null && coupon.used_count >= coupon.usage_limit) {
      return { valid: false, discount: 0, type: '', error: 'Coupon usage limit reached' };
    }
    
    if (subtotal < coupon.min_purchase) {
      return { valid: false, discount: 0, type: '', error: `Minimum purchase of $${coupon.min_purchase.toFixed(2)} required` };
    }
    
    let discount = 0;
    if (coupon.discount_type === 'percentage') {
      discount = (subtotal * coupon.discount_value) / 100;
      if (coupon.max_discount !== null && discount > coupon.max_discount) {
        discount = coupon.max_discount;
      }
    } else if (coupon.discount_type === 'flat') {
      discount = coupon.discount_value;
    } else if (coupon.discount_type === 'free_shipping') {
      discount = 15; // Represents standard flat shipping cost
    }
    
    return { valid: true, discount, type: coupon.discount_type, coupon };
  }

  incrementCouponUsage(couponId: string): void {
    const coupons = this.getItem<Coupon[]>('db_coupons', MOCK_COUPONS);
    const index = coupons.findIndex(c => c.id === couponId);
    if (index !== -1) {
      coupons[index].used_count += 1;
      this.setItem('db_coupons', coupons);
    }
  }

  createCoupon(couponData: Omit<Coupon, 'id' | 'used_count' | 'created_at'>): Coupon {
    const coupons = this.getItem<Coupon[]>('db_coupons', MOCK_COUPONS);
    const newCoupon: Coupon = {
      ...couponData,
      id: `cp-${Date.now()}`,
      used_count: 0,
      created_at: new Date().toISOString()
    };
    coupons.unshift(newCoupon);
    this.setItem('db_coupons', coupons);
    return newCoupon;
  }
}

export const mockDB = new LocalStoreDB();
export const mockUser = MOCK_CUSTOMER;
export const mockAdmin = MOCK_ADMIN;
