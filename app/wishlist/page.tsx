'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Trash2, ShoppingCart, Share2, ArrowLeft } from 'lucide-react';
import { useWishlistStore } from '../../store/use-wishlist';
import { useCartStore } from '../../store/use-cart';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlistStore();
  const addItem = useCartStore((state) => state.addItem);

  const handleMoveToCart = (product: any) => {
    // Select first variant or make default
    const variant = product.variants?.[0] || {
      id: `default-${product.id}`,
      product_id: product.id,
      name: 'Standard',
      sku: `SKU-${product.id}`,
      barcode: null,
      price: product.price,
      compare_at_price: product.compare_at_price,
      weight: 0.5,
      options: {}
    };
    
    addItem(product, variant, 1);
    removeFromWishlist(product.id);
    toast.success(`${product.name} moved to bag`, { icon: '🛍️' });
  };

  const handleShareWishlist = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/wishlist?shared=true`;
      navigator.clipboard.writeText(url);
      toast.success('Wishlist link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b pb-8 mb-10 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase tracking-wide">
            MY WISHLIST
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 font-mono">
            {items.length} premium items saved
          </p>
        </div>

        {items.length > 0 && (
          <button
            onClick={handleShareWishlist}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-semibold text-zinc-700 dark:text-zinc-300 focus:outline-none"
          >
            <Share2 className="h-4 w-4" /> <span>SHARE WISHLIST</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 px-4 space-y-4">
          <div className="p-5 rounded-full bg-zinc-150 dark:bg-zinc-900 text-zinc-400">
            <Heart className="h-12 w-12" />
          </div>
          <h2 className="text-lg font-heading font-bold text-zinc-900 dark:text-zinc-50 uppercase">Your wishlist is empty</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">Save items while browsing to monitor them here and buy later.</p>
          <Link
            href="/shop"
            className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider transition-all"
          >
            DISCOVER PRODUCTS
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((product) => (
            <div 
              key={product.id}
              className="relative flex flex-col rounded-3xl glass-card border overflow-hidden bg-white/40 dark:bg-zinc-950/40 hover:shadow-lg transition-all group"
            >
              {/* Product Image */}
              <Link href={`/product/${product.slug}`} className="relative aspect-square w-full overflow-hidden bg-zinc-50 dark:bg-zinc-900">
                <img 
                  src={product.images?.[0]?.url} 
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              {/* Product Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
                    {product.brand?.name || 'Sri Bloom'}
                  </span>
                  <Link href={`/product/${product.slug}`} className="block mt-1">
                    <h3 className="text-sm font-heading font-bold text-zinc-900 dark:text-zinc-100 hover:text-primary">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-900 pt-4 mt-4">
                  <span className="text-sm font-mono font-bold text-zinc-950 dark:text-zinc-50">
                    ${product.price.toFixed(2)}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="p-2 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-red-500 hover:border-red-200 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="flex items-center px-4 py-2 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider transition-all"
                    >
                      <ShoppingCart className="h-3.5 w-3.5 mr-1.5" /> BAG
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
