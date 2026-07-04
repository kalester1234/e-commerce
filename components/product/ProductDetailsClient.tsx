'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Star, 
  Heart, 
  ShoppingBag, 
  ChevronRight, 
  Sparkles,
  Shield, 
  Truck, 
  RotateCcw,
  Plus,
  Minus,
  MessageSquare,
  ThumbsUp,
  CheckCircle,
  HelpCircle,
  HelpCircleIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, ProductVariant, Review } from '../../types';
import { useCartStore } from '../../store/use-cart';
import { useWishlistStore } from '../../store/use-wishlist';
import { mockDB } from '../../lib/mock-data';
import toast from 'react-hot-toast';
import ProductCard from './ProductCard';

interface ProductDetailsClientProps {
  initialProduct: Product;
}

const ROTATION_IMAGES = [
  'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
];

export default function ProductDetailsClient({ initialProduct }: ProductDetailsClientProps) {
  const [product, setProduct] = useState(initialProduct);
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(product.id));

  // Gallery States
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [viewerMode, setViewerMode] = useState<'standard' | '360'>('standard');
  const [rotationIndex, setRotationIndex] = useState(0);

  // Variant States
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants?.[0] || {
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
    }
  );

  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<'subscribe' | 'onetime'>('subscribe');

  // Accordion Tab States
  const [activeTab, setActiveTab] = useState<'specs' | 'shipping' | 'warranty'>('specs');

  // Review list states
  const [reviews, setReviews] = useState<Review[]>(() => mockDB.getReviews(product.id));
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
  });
  const [reviewFormOpen, setReviewFormOpen] = useState(false);

  // Custom cross-sell items matching Screenshot 5 ("Enhance Your Routine")
  const relatedProducts = useMemo(() => {
    const all = mockDB.getProducts();
    return [
      all.find(p => p.slug === 'purifying-clay-mask'),
      all.find(p => p.slug === 'hydration-mist'),
      all.find(p => p.slug === 'nourishing-body-oil'),
    ].filter(Boolean) as Product[];
  }, []);

  const price = selectedVariant.price || product.price;
  const comparePrice = selectedVariant.compare_at_price || product.compare_at_price;
  const isSubscribe = purchaseType === 'subscribe';
  const finalPrice = isSubscribe ? price * 0.85 : price;
  const hasDiscount = !!comparePrice && comparePrice > finalPrice;
  const stock = selectedVariant.stock ?? 10;

  const handleAddToCart = () => {
    const itemToAdd = {
      ...product,
      price: finalPrice
    };
    addItem(itemToAdd, selectedVariant, quantity);
    toast.success(`${quantity} x ${product.name} added to cart`, {
      icon: '🛍️',
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.title.trim() || !newReview.comment.trim()) {
      toast.error('Please complete all review fields.');
      return;
    }

    const review = mockDB.addReview({
      product_id: product.id,
      user_id: 'user-current',
      rating: newReview.rating,
      title: newReview.title,
      comment: newReview.comment,
      images: [],
      is_verified: true,
      user: {
        full_name: 'Alexander Vance',
        avatar_url: null,
      }
    });

    setReviews(prev => [review, ...prev]);
    
    setProduct(prev => ({
      ...prev,
      reviews_count: prev.reviews_count + 1,
      rating: Number(((prev.rating * prev.reviews_count + review.rating) / (prev.reviews_count + 1)).toFixed(2))
    }));

    setNewReview({ rating: 5, title: '', comment: '' });
    setReviewFormOpen(false);
    toast.success('Thank you for your review!');
  };

  const incrementHelpful = (reviewId: string) => {
    setReviews(prev => prev.map(r => {
      if (r.id === reviewId) {
        return { ...r, helpful_votes: r.helpful_votes + 1 };
      }
      return r;
    }));
    toast.success('Vote recorded');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider mb-6">
        <Link href="/shop" className="hover:text-primary">Shop</Link>
        <span className="text-zinc-300 dark:text-zinc-700">/</span>
        <span className="text-zinc-400">Collections</span>
        <span className="text-zinc-300 dark:text-zinc-700">/</span>
        <span className="text-zinc-600 dark:text-zinc-300">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        {/* Left Side: Interactive Luxury Gallery */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/5] w-full rounded-[32px] overflow-hidden bg-zinc-50 dark:bg-zinc-900 border">
            {viewerMode === 'standard' ? (
              <img
                src={product.images?.[activeImageIndex]?.url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
            ) : (
              <div className="relative h-full w-full flex flex-col justify-between p-6">
                <img
                  src={ROTATION_IMAGES[rotationIndex]}
                  alt="360 rotation angle"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                
                <div className="relative z-10 self-center bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-semibold text-white tracking-widest uppercase flex items-center">
                  <Sparkles className="h-3.5 w-3.5 mr-1.5 text-primary animate-pulse" />
                  Drag Slider to Rotate 360°
                </div>

                <div className="relative z-10 w-full mt-auto bg-black/60 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
                  <input
                    type="range"
                    min="0"
                    max="4"
                    value={rotationIndex}
                    onChange={(e) => setRotationIndex(Number(e.target.value))}
                    className="w-full accent-primary bg-zinc-700 h-1 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-zinc-400 mt-2">
                    <span>FRONT</span>
                    <span>90° VIEW</span>
                    <span>BACK PROFILE</span>
                    <span>270° VIEW</span>
                    <span>TOP SHOT</span>
                  </div>
                </div>
              </div>
            )}

            {/* Float viewer toggles */}
            <div className="absolute top-4 left-4 z-10 flex space-x-2">
              <button
                onClick={() => setViewerMode('standard')}
                className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all shadow-md cursor-pointer ${
                  viewerMode === 'standard'
                    ? 'bg-primary text-white'
                    : 'bg-white/80 dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 hover:bg-white'
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => setViewerMode('360')}
                className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all shadow-md flex items-center cursor-pointer ${
                  viewerMode === '360'
                    ? 'bg-primary text-white'
                    : 'bg-white/80 dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 hover:bg-white'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 mr-1.5" /> 360° View
              </button>
            </div>
          </div>

          {/* Thumbnails grid */}
          {viewerMode === 'standard' && (
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {product.images?.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative h-20 w-20 flex-shrink-0 rounded-2xl overflow-hidden border bg-zinc-50 dark:bg-zinc-900 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-primary ring-2 ring-primary/20' : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt_text || 'Thumbnail'}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Details & Configurator */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="flex text-amber-500 space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-zinc-400 font-semibold font-mono">({product.reviews_count} Reviews)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight uppercase leading-tight">
              {product.name}
            </h1>

            <div className="flex items-baseline space-x-3 pt-2">
              <span className="text-2xl font-mono font-bold text-zinc-950 dark:text-zinc-50">
                ${finalPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-sm font-mono line-through text-zinc-400">
                  ${comparePrice?.toFixed(2) || (price * 1.15).toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {product.description}
          </p>

          {/* Sizes Selection (Screenshot 3) */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-heading">
                Size
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-6 py-2.5 rounded-full border text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                      selectedVariant.id === v.id
                        ? 'border-primary text-primary bg-primary/5 font-bold'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 bg-white dark:bg-zinc-950'
                    }`}
                  >
                    {v.options.size || v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Purchase Options Radio Box (Screenshot 3) */}
          <div className="space-y-3 pt-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-heading">
              Frequency
            </label>
            <div className="border border-zinc-250 dark:border-zinc-850 rounded-2xl overflow-hidden divide-y divide-zinc-200 dark:divide-zinc-800/80">
              <label 
                onClick={() => setPurchaseType('subscribe')}
                className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${purchaseType === 'subscribe' ? 'bg-[#005f56]/5 dark:bg-[#005f56]/10' : 'bg-white dark:bg-zinc-950'}`}
              >
                <div className="flex items-center space-x-3">
                  <input 
                    type="radio" 
                    name="purchase_type"
                    checked={purchaseType === 'subscribe'}
                    onChange={() => {}}
                    className="h-4.5 w-4.5 text-primary accent-primary cursor-pointer"
                  />
                  <span className="text-xs font-semibold text-zinc-850 dark:text-zinc-150">Subscribe & Save 15%</span>
                </div>
                <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-50">${(price * 0.85).toFixed(2)}</span>
              </label>

              <label 
                onClick={() => setPurchaseType('onetime')}
                className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${purchaseType === 'onetime' ? 'bg-[#005f56]/5 dark:bg-[#005f56]/10' : 'bg-white dark:bg-zinc-950'}`}
              >
                <div className="flex items-center space-x-3">
                  <input 
                    type="radio" 
                    name="purchase_type"
                    checked={purchaseType === 'onetime'}
                    onChange={() => {}}
                    className="h-4.5 w-4.5 text-primary accent-primary cursor-pointer"
                  />
                  <span className="text-xs font-semibold text-zinc-850 dark:text-zinc-150">One-time purchase</span>
                </div>
                <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-50">${price.toFixed(2)}</span>
              </label>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-4 pt-4">
            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={stock === 0}
              className="flex-1 py-4 px-8 rounded-full bg-primary disabled:opacity-45 hover:bg-primary-dark text-white text-xs font-bold tracking-widest uppercase transition-all shadow-lg shadow-primary/20 flex items-center justify-center cursor-pointer focus:outline-none"
            >
              Add to Cart <ShoppingBag className="h-4 w-4 ml-2" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-3.5 rounded-full border shadow-sm transition-all focus:outline-none cursor-pointer ${
                isInWishlist
                  ? 'bg-red-500 text-white border-red-500 shadow-red-500/25'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'
              }`}
            >
              <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Bullet List Details (Screenshot 3) */}
          <div className="space-y-3 pt-6 border-t dark:border-zinc-900">
            <div className="flex items-center text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              <Truck className="h-4 w-4 mr-2.5 text-primary" />
              <span>Free shipping on orders over $100</span>
            </div>
            <div className="flex items-center text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              <CheckCircle className="h-4 w-4 mr-2.5 text-[#005f56] dark:text-emerald-400" />
              <span>100% Organic & Cruelty-Free</span>
            </div>
            <div className="flex items-center text-xs text-zinc-500 dark:text-zinc-400 font-medium">
              <RotateCcw className="h-4 w-4 mr-2.5 text-primary" />
              <span>30-day vitality guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Reviews Log */}
      <section className="border-t border-zinc-200 dark:border-zinc-800 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10">
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50">CUSTOMER REVIEWS</h2>
            <p className="text-xs text-zinc-400 font-mono mt-1">Verified purchaser feedback and ratings log</p>
          </div>
          
          <button
            onClick={() => setReviewFormOpen(!reviewFormOpen)}
            className="mt-4 sm:mt-0 px-6 py-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-semibold tracking-wider uppercase text-zinc-700 dark:text-zinc-300 focus:outline-none"
          >
            {reviewFormOpen ? 'Close Editor' : 'Write a Review'}
          </button>
        </div>

        {/* Review form drawer overlay */}
        <AnimatePresence>
          {reviewFormOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-zinc-50 dark:bg-zinc-950 p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 mb-10"
            >
              <form onSubmit={handleReviewSubmit} className="space-y-4 max-w-xl">
                <h4 className="text-sm font-heading font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wide">Write Your Verified Review</h4>
                
                {/* Stars select */}
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold text-zinc-500">Rating:</span>
                  <div className="flex space-x-1 text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                        className="p-0.5 hover:scale-110 transition-transform"
                      >
                        <Star className={`h-5 w-5 ${newReview.rating >= star ? 'fill-current' : 'text-zinc-300 dark:text-zinc-700'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-500">Title</label>
                  <input
                    type="text"
                    value={newReview.title}
                    onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="E.g. Exceptional acoustics and design"
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-500">Comment</label>
                  <textarea
                    rows={4}
                    value={newReview.comment}
                    onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                    placeholder="Tell other buyers about design, dimensions, sound quality..."
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md shadow-primary/10"
                >
                  SUBMIT REVIEW
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews log feeds */}
        {reviews.length === 0 ? (
          <div className="text-center py-10 text-zinc-500 text-sm">
            <MessageSquare className="h-8 w-8 mx-auto mb-2 text-zinc-400" />
            No reviews yet for this product. Be the first to share your experience!
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-6 rounded-3xl border border-zinc-150 dark:border-zinc-900 bg-white dark:bg-zinc-950/40 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <div className="flex text-amber-500 space-x-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                      {[...Array(5 - rev.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 text-zinc-200 dark:text-zinc-800" />
                      ))}
                    </div>
                    <span className="text-xs font-heading font-bold text-zinc-900 dark:text-zinc-50">{rev.title}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 font-mono text-[10px] text-zinc-400">
                    <span>{rev.user?.full_name || 'Verified Buyer'}</span>
                    <span>•</span>
                    <span>{new Date(rev.created_at).toLocaleDateString()}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {rev.comment}
                </p>

                {rev.admin_reply && (
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-xs text-zinc-600 dark:text-zinc-300 border border-zinc-200/50 dark:border-zinc-800/50 pl-6 border-l-primary relative">
                    <div className="absolute top-4 left-3 w-1.5 h-6 rounded bg-primary" />
                    <span className="font-heading font-bold uppercase tracking-wider text-[9px] text-primary block mb-1">Aurora Botanical Response</span>
                    {rev.admin_reply}
                  </div>
                )}

                {/* Helpful voting */}
                <div className="flex items-center space-x-4 pt-2 border-t dark:border-zinc-900/60">
                  <button
                    onClick={() => incrementHelpful(rev.id)}
                    className="flex items-center space-x-1.5 text-[10px] font-semibold text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 focus:outline-none cursor-pointer"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" /> <span>Helpful ({rev.helpful_votes})</span>
                  </button>
                  {rev.is_verified && (
                    <span className="flex items-center text-[9px] font-bold text-green-600 dark:text-green-400 font-mono bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                      <CheckCircle className="h-3 w-3 mr-1" /> VERIFIED PURCHASE
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related Products Catalog */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-zinc-200 dark:border-zinc-800 py-16">
          <h2 className="text-xl font-heading font-extrabold text-[#005f56] dark:text-zinc-50 uppercase tracking-wider mb-8">
            Enhance Your Routine
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
