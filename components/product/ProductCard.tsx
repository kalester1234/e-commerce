'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { useCartStore } from '../../store/use-cart';
import { useWishlistStore } from '../../store/use-wishlist';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(product.id));

  const basePrice = product.price;
  const comparePrice = product.compare_at_price;
  const hasDiscount = !!comparePrice && comparePrice > basePrice;
  const primaryImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';
  const hoverImage = product.images?.[1]?.url || primaryImage;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Default to the first variant if exists, else mock a default variant
    const variant = product.variants?.[0] || {
      id: `default-${product.id}`,
      product_id: product.id,
      name: 'Standard',
      sku: `SKU-${product.id}`,
      barcode: null,
      price: product.price,
      compare_at_price: product.compare_at_price,
      weight: 0.5,
      dimensions: null,
      options: {}
    };
    
    addItem(product, variant, 1);
    toast.success(`${product.name} added to bag`, {
      icon: '🛍️',
    });
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!isInWishlist) {
      toast.success(`${product.name} saved to wishlist`, {
        icon: '💖',
      });
    } else {
      toast.success(`${product.name} removed from wishlist`);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col rounded-3xl glass-card border overflow-hidden bg-white/40 dark:bg-zinc-950/40 hover:shadow-xl dark:hover:shadow-zinc-950/50 transition-all duration-300"
    >
      {/* Wishlist Floating Button */}
      <button
        onClick={handleWishlistToggle}
        className={`absolute top-4 right-4 z-10 p-2.5 rounded-full backdrop-blur-md border border-white/20 shadow-sm transition-all focus:outline-none cursor-pointer ${
          isInWishlist 
            ? 'bg-red-500 text-white border-red-400' 
            : 'bg-white/60 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-900'
        }`}
        aria-label="Add to Wishlist"
      >
        <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
      </button>

      {/* Image Gallery link wrapper */}
      <Link href={`/product/${product.slug}`} className="relative aspect-square w-full overflow-hidden bg-zinc-50 dark:bg-zinc-900/50">
        {/* Main image */}
        <img
          src={primaryImage}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 group-hover:opacity-0"
          loading="lazy"
        />
        {/* Hover image */}
        <img
          src={hoverImage}
          alt={`${product.name} alternate view`}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          loading="lazy"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
          <button 
            onClick={handleAddToCart}
            className="p-3 rounded-full bg-white text-zinc-900 hover:bg-primary hover:text-white transition-all shadow-md focus:outline-none"
            title="Quick Add to Cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
          <div className="p-3 rounded-full bg-white text-zinc-900 hover:bg-zinc-100 transition-all shadow-md focus:outline-none">
            <Eye className="h-4 w-4" />
          </div>
        </div>
      </Link>

      {/* Details Box */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          {/* Brand & Stars */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
              {product.brand?.name || 'Sri Bloom'}
            </span>
            <div className="flex items-center text-amber-500 space-x-0.5">
              <Star className="h-3 w-3 fill-current" />
              <span className="text-[10px] font-mono font-semibold text-zinc-700 dark:text-zinc-300">
                {product.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="text-sm font-heading font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1 min-h-[2rem]">
            {product.description}
          </p>
        </div>

        {/* Pricing & Add to Cart button */}
        <div className="flex items-center justify-between mt-4 pt-2.5 border-t border-zinc-100 dark:border-zinc-900">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-[10px] font-mono line-through text-zinc-400">
                ${comparePrice.toFixed(2)}
              </span>
            )}
            <span className="text-sm font-mono font-bold text-zinc-900 dark:text-zinc-100">
              ${basePrice.toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-primary hover:text-white hover:border-primary transition-all focus:outline-none cursor-pointer"
            aria-label="Add to Bag"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
