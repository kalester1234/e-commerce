'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Filter, 
  SlidersHorizontal, 
  Search, 
  Grid, 
  List, 
  X,
  ChevronDown
} from 'lucide-react';
import { mockDB, MOCK_CATEGORIES, MOCK_BRANDS } from '../../lib/mock-data';
import ProductCard from '../../components/product/ProductCard';
import { Product } from '../../types';

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // URL Parameter synchronization
  const categoryParam = searchParams.get('category') || '';
  const brandParam = searchParams.get('brand') || '';
  const searchParam = searchParams.get('search') || '';

  // Products state
  const allProducts = useMemo(() => mockDB.getProducts(), []);
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedBrand, setSelectedBrand] = useState(brandParam);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [priceRange, setPriceRange] = useState(2500); // max price boundary
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  
  // Mobile filter sidebar state
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state with URL parameter updates (e.g. from Megamenu or Search trigger)
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    setSelectedBrand(brandParam);
  }, [brandParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  // Compute filtered & sorted products
  const filteredProducts = useMemo(() => {
    return allProducts
      .filter((product) => {
        // Category Filter
        if (selectedCategory && product.category?.slug !== selectedCategory) {
          return false;
        }
        
        // Brand Filter
        if (selectedBrand && product.brand?.slug !== selectedBrand) {
          return false;
        }
        
        // Search Filter (checks title, brand name, and description)
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchesTitle = product.name.toLowerCase().includes(query);
          const matchesDesc = product.description.toLowerCase().includes(query);
          const matchesBrand = product.brand?.name.toLowerCase().includes(query) || false;
          if (!matchesTitle && !matchesDesc && !matchesBrand) {
            return false;
          }
        }
        
        // Price Filter
        if (product.price > priceRange) {
          return false;
        }
        
        // Inventory availability
        if (onlyInStock) {
          const totalStock = product.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) || 0;
          if (totalStock === 0) {
            return false;
          }
        }
        
        return true;
      })
      .sort((a, b) => {
        // Sort selections
        if (sortBy === 'price-low') {
          return a.price - b.price;
        }
        if (sortBy === 'price-high') {
          return b.price - a.price;
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        if (sortBy === 'newest') {
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        }
        // Default featured: featured first, then best seller
        const scoreA = (a.is_featured ? 2 : 0) + (a.is_best_seller ? 1 : 0);
        const scoreB = (b.is_featured ? 2 : 0) + (b.is_best_seller ? 1 : 0);
        return scoreB - scoreA;
      });
  }, [allProducts, selectedCategory, selectedBrand, searchQuery, priceRange, onlyInStock, sortBy]);

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setSearchQuery('');
    setPriceRange(2500);
    setOnlyInStock(false);
    setSortBy('featured');
    router.push('/shop');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 flex-1 flex flex-col space-y-12">
      {/* Title & Description Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-6xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase tracking-tight leading-none">
          Vitality Collection
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Discover our premium botanical formulations, meticulously crafted to restore balance, enhance radiance, and elevate your daily wellness rituals.
        </p>
      </div>

      {/* Filters & Sorting Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b pb-6">
        {/* Pills category selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => {
              setSelectedCategory('');
              router.push('/shop');
            }}
            className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
              !selectedCategory 
                ? 'bg-primary text-white shadow-md shadow-primary/10' 
                : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 bg-white dark:bg-zinc-950'
            }`}
          >
            All Products
          </button>
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.slug);
                router.push(`/shop?category=${cat.slug}`);
              }}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.slug 
                  ? 'bg-primary text-white shadow-md shadow-primary/10' 
                  : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 bg-white dark:bg-zinc-950'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort select dropdown */}
        <div className="flex items-center space-x-3.5 flex-shrink-0">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Sort By</span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 text-xs font-bold tracking-wider uppercase rounded-full border border-zinc-250 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 cursor-pointer focus:border-primary focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newly Arrived</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid listing */}
      <div className="w-full flex-1 flex flex-col">
        {filteredProducts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-20 px-4">
            <h3 className="text-lg font-heading font-bold text-zinc-900 dark:text-zinc-50">No products match</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm">
              We couldn't find any products in this specific category collection.
            </p>
            <button
              onClick={handleClearFilters}
              className="mt-6 px-6 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-wider transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-20 text-center font-heading font-semibold text-zinc-500 flex flex-col items-center justify-center space-y-4">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <span>Loading catalog catalog...</span>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
