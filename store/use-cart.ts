import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Coupon, Product, ProductVariant } from '../types';
import { mockDB } from '../lib/mock-data';

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  couponError: string | null;
  discountAmount: number;
  
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
  
  // Helpers
  getTotals: () => {
    subtotal: number;
    tax: number;
    shipping: number;
    discount: number;
    total: number;
  };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      couponError: null,
      discountAmount: 0,
      
      addItem: (product, variant, quantity = 1) => {
        const { items } = get();
        const existingIndex = items.findIndex(
          (item) => item.productId === product.id && item.variantId === variant.id
        );
        
        let newItems = [...items];
        if (existingIndex > -1) {
          newItems[existingIndex].quantity += quantity;
        } else {
          newItems.push({
            productId: product.id,
            variantId: variant.id,
            quantity,
            product,
            variant,
          });
        }
        
        set({ items: newItems });
        // Re-evaluate coupon if applied
        const { coupon } = get();
        if (coupon) {
          get().applyCoupon(coupon.code);
        }
      },
      
      removeItem: (productId, variantId) => {
        const { items } = get();
        const newItems = items.filter(
          (item) => !(item.productId === productId && item.variantId === variantId)
        );
        set({ items: newItems });
        
        // Re-evaluate coupon if applied
        const { coupon } = get();
        if (coupon) {
          if (newItems.length === 0) {
            get().removeCoupon();
          } else {
            get().applyCoupon(coupon.code);
          }
        }
      },
      
      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        
        const { items } = get();
        const newItems = items.map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity };
          }
          return item;
        });
        
        set({ items: newItems });
        
        // Re-evaluate coupon if applied
        const { coupon } = get();
        if (coupon) {
          get().applyCoupon(coupon.code);
        }
      },
      
      applyCoupon: (code) => {
        const { items } = get();
        if (items.length === 0) {
          set({ coupon: null, couponError: 'Cart is empty', discountAmount: 0 });
          return false;
        }
        
        const subtotal = items.reduce((sum, item) => {
          const price = item.variant.price || item.product.price;
          return sum + price * item.quantity;
        }, 0);
        
        const result = mockDB.validateCoupon(code, subtotal);
        if (result.valid && result.coupon) {
          set({
            coupon: result.coupon,
            couponError: null,
            discountAmount: result.discount,
          });
          return true;
        } else {
          set({
            coupon: null,
            couponError: result.error || 'Invalid coupon',
            discountAmount: 0,
          });
          return false;
        }
      },
      
      removeCoupon: () => {
        set({ coupon: null, couponError: null, discountAmount: 0 });
      },
      
      clearCart: () => {
        set({ items: [], coupon: null, couponError: null, discountAmount: 0 });
      },
      
      getTotals: () => {
        const { items, discountAmount } = get();
        const subtotal = items.reduce((sum, item) => {
          const price = item.variant.price ?? item.product.price;
          return sum + price * item.quantity;
        }, 0);
        
        const discount = discountAmount;
        // Standard luxury tax (8%)
        const tax = Math.round((subtotal - discount) * 0.08 * 100) / 100;
        // Free shipping on subtotal > $500, otherwise $15
        const shipping = subtotal > 500 || subtotal === 0 ? 0 : 15;
        const total = Math.max(0, Math.round((subtotal - discount + tax + shipping) * 100) / 100);
        
        return {
          subtotal,
          tax,
          shipping,
          discount,
          total,
        };
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

export const useCartTotals = () => {
  const items = useCartStore((state) => state.items);
  const discountAmount = useCartStore((state) => state.discountAmount);
  
  const subtotal = items.reduce((sum, item) => {
    const price = item.variant.price ?? item.product.price;
    return sum + price * item.quantity;
  }, 0);
  
  const discount = discountAmount;
  const tax = Math.round((subtotal - discount) * 0.08 * 100) / 100;
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 15;
  const total = Math.max(0, Math.round((subtotal - discount + tax + shipping) * 100) / 100);
  
  return {
    subtotal,
    tax,
    shipping,
    discount,
    total,
  };
};

