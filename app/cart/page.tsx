'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Sparkles, 
  Tag, 
  HelpCircle,
  Percent,
  CheckCircle,
  XCircle,
  Archive,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore, useCartTotals } from '../../store/use-cart';
import { mockDB } from '../../lib/mock-data';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items, coupon, discountAmount, couponError } = useCartStore();
  const totals = useCartTotals();
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const removeCoupon = useCartStore((state) => state.removeCoupon);

  const [couponCode, setCouponCode] = useState(coupon?.code || '');
  const [saveForLater, setSaveForLater] = useState<any[]>([]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const success = applyCoupon(couponCode);
    if (success) {
      toast.success('Discount coupon applied successfully');
    } else {
      toast.error(useCartStore.getState().couponError || 'Failed to apply coupon');
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponCode('');
    toast.success('Coupon removed');
  };

  const handleSaveForLater = (item: any) => {
    setSaveForLater(prev => [...prev, item]);
    removeItem(item.productId, item.variantId);
    toast.success(`${item.product.name} saved for later`);
  };

  const handleMoveToCart = (item: any) => {
    useCartStore.getState().addItem(item.product, item.variant, item.quantity);
    setSaveForLater(prev => prev.filter(i => !(i.productId === item.productId && i.variantId === item.variantId)));
    toast.success(`${item.product.name} added back to bag`);
  };

  const handleRemoveSaved = (item: any) => {
    setSaveForLater(prev => prev.filter(i => !(i.productId === item.productId && i.variantId === item.variantId)));
    toast.success(`${item.product.name} removed from saved list`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex flex-col">
      <div className="border-b pb-8 mb-10">
        <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase tracking-wide">
          SHOPPING BAG
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 font-mono">
          Items are reserved for 60 minutes
        </p>
      </div>

      {items.length === 0 && saveForLater.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 px-4 space-y-4">
          <div className="p-5 rounded-full bg-zinc-150 dark:bg-zinc-900 text-zinc-400">
            <ShoppingBag className="h-12 w-12" />
          </div>
          <h2 className="text-lg font-heading font-bold text-zinc-900 dark:text-zinc-50 uppercase">Your bag is empty</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">Explore our high-fidelity transparent audio items and organic athletic runners.</p>
          <Link
            href="/shop"
            className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider transition-all"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Cart Items list */}
          <div className="lg:col-span-8 space-y-8">
            {items.length > 0 && (
              <div className="space-y-4">
                {items.map((item) => {
                  const price = item.variant.price || item.product.price;
                  return (
                    <div 
                      key={`${item.productId}-${item.variantId}`}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 rounded-3xl glass-card border border-zinc-200/50 dark:border-zinc-800/50 hover:shadow-md transition-all gap-4"
                    >
                      <div className="flex items-center space-x-4">
                        <img 
                          src={item.product.images?.[0]?.url} 
                          alt={item.product.name} 
                          className="h-20 w-20 rounded-2xl object-cover border bg-zinc-50 dark:bg-zinc-900"
                        />
                        <div>
                          <Link href={`/product/${item.product.slug}`} className="text-sm font-heading font-bold text-zinc-950 dark:text-zinc-50 hover:text-primary">
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{item.variant.name}</p>
                          <p className="text-xs font-mono text-zinc-400 mt-0.5">SKU: {item.variant.sku}</p>
                        </div>
                      </div>

                      {/* Middle: Controls */}
                      <div className="flex items-center justify-between w-full sm:w-auto space-x-6 sm:space-x-8">
                        {/* Qty adjusters */}
                        <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-full bg-white dark:bg-zinc-950">
                          <button
                            onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                            className="px-3 py-1.5 text-zinc-500 hover:text-zinc-850 dark:hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-3 font-mono font-bold text-xs text-zinc-850 dark:text-zinc-150">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                            className="px-3 py-1.5 text-zinc-500 hover:text-zinc-850 dark:hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-50 block">
                            ${(price * item.quantity).toFixed(2)}
                          </span>
                          <span className="text-[10px] text-zinc-400 font-mono">
                            ${price.toFixed(2)} each
                          </span>
                        </div>

                        {/* Save & Delete */}
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleSaveForLater(item)}
                            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-250 transition-colors"
                            title="Save for Later"
                          >
                            <Archive className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => removeItem(item.productId, item.variantId)}
                            className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-400 hover:text-red-650 transition-colors"
                            title="Delete Item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Saved For Later items Section */}
            {saveForLater.length > 0 && (
              <div className="pt-8 border-t border-dashed space-y-4">
                <h3 className="font-heading text-base font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-widest flex items-center">
                  <Archive className="h-4.5 w-4.5 mr-2 text-primary" /> Saved For Later ({saveForLater.length})
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {saveForLater.map((item) => (
                    <div 
                      key={`${item.productId}-${item.variantId}`}
                      className="flex p-4 rounded-2xl border border-zinc-250/50 dark:border-zinc-900/60 bg-zinc-50/50 dark:bg-zinc-950/30 items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <img 
                          src={item.product.images?.[0]?.url} 
                          alt={item.product.name} 
                          className="h-14 w-14 rounded-xl object-cover bg-zinc-100 dark:bg-zinc-900"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-zinc-950 dark:text-zinc-50 line-clamp-1">{item.product.name}</h4>
                          <span className="text-[10px] text-zinc-400 font-mono">${(item.variant.price || item.product.price).toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleMoveToCart(item)}
                          className="px-3 py-1.5 rounded-full bg-white dark:bg-zinc-900 hover:bg-primary dark:hover:bg-primary text-zinc-700 hover:text-white dark:text-zinc-300 text-[10px] font-bold border transition-all"
                        >
                          Move To Cart
                        </button>
                        <button
                          onClick={() => handleRemoveSaved(item)}
                          className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-400 hover:text-red-500 rounded-full transition-colors"
                        >
                          <XCircle className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Checkout Invoice Panel */}
          {items.length > 0 && (
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              {/* Promo code application */}
              <div className="glass-card rounded-[32px] p-6 border shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-heading">Apply Promotion</h4>
                
                {coupon ? (
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-green-500/10 text-green-700 dark:text-green-400 border border-green-500/20 text-xs">
                    <div className="flex items-center">
                      <Percent className="h-4 w-4 mr-2" />
                      <span className="font-bold">{coupon.code} Applied</span>
                    </div>
                    <button 
                      onClick={handleRemoveCoupon}
                      className="text-[10px] font-bold underline hover:text-green-900"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="PROMOCODE"
                      className="flex-1 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-mono tracking-wider"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold tracking-wider transition-all"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {!coupon && couponError && (
                  <p className="text-[10px] text-red-500 font-semibold">{couponError}</p>
                )}
              </div>

              {/* Order Invoice Subtotals */}
              <div className="glass-card rounded-[32px] p-6 border shadow-sm space-y-6 bg-zinc-50/20">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-heading">Invoice Estimates</h4>
                
                <div className="space-y-3.5 text-sm">
                  <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Subtotal</span>
                    <span className="font-mono text-zinc-950 dark:text-zinc-50">${totals.subtotal.toFixed(2)}</span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>Coupon Discount</span>
                      <span className="font-mono">-${totals.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Priority Shipping</span>
                    <span className="font-mono text-zinc-950 dark:text-zinc-50">
                      {totals.shipping === 0 ? 'Complimentary' : `$${totals.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Estimated Tax (8%)</span>
                    <span className="font-mono text-zinc-950 dark:text-zinc-50">${totals.tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-4 text-base font-bold text-zinc-950 dark:text-zinc-50">
                    <span>Invoice Total</span>
                    <span className="font-mono">${totals.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/checkout"
                    className="flex w-full items-center justify-center py-4 rounded-full bg-primary hover:bg-primary-dark text-white text-sm font-semibold tracking-wider transition-all shadow-lg shadow-primary/20 group"
                  >
                    SECURE CHECKOUT <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <p className="text-[10px] text-zinc-400 text-center mt-3 font-mono">
                    Transactions are encrypted using 256-bit SSL protocols.
                  </p>
                </div>
              </div>

              {/* Back to catalog */}
              <Link 
                href="/shop" 
                className="flex items-center justify-center text-xs font-semibold text-zinc-500 hover:text-primary transition-colors py-2 border border-dashed rounded-full"
              >
                <ArrowLeft className="h-3.5 w-3.5 mr-2" /> Return to Catalog browse
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
