'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useThemeStore } from '../../store/use-theme';
import { useCartStore, useCartTotals } from '../../store/use-cart';
import { useWishlistStore } from '../../store/use-wishlist';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  User, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Sparkles,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Settings,
  ShoppingBagIcon,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockUser, mockAdmin, mockDB, MOCK_CATEGORIES } from '../../lib/mock-data';
import toast from 'react-hot-toast';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  
  // Theme State
  const { resolvedTheme, toggleTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  
  // Cart & Wishlist State
  const cartItems = useCartStore((state) => state.items);
  const cartTotals = useCartTotals();
  const wishlistItems = useWishlistStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  
  // Navigation / Drawer States
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Authentication Role Mocking
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  useEffect(() => {
    setMounted(true);
    // Default logged in as customer for demonstration
    const storedUser = localStorage.getItem('current_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    } else {
      localStorage.setItem('current_user', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
    }
  }, []);

  const handleRoleToggle = () => {
    if (!currentUser) return;
    const nextUser = currentUser.role === 'customer' ? mockAdmin : mockUser;
    localStorage.setItem('current_user', JSON.stringify(nextUser));
    setCurrentUser(nextUser);
    toast.success(`Switched role to ${nextUser.role === 'admin' ? 'Admin' : 'Customer'}`);
    setUserDropdownOpen(false);
    
    // Redirect accordingly
    if (nextUser.role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    setCurrentUser(null);
    clearCart();
    toast.success('Logged out successfully');
    setUserDropdownOpen(false);
    router.push('/');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto max-w-7xl w-[95%] bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md rounded-full shadow-lg border border-zinc-250/50 dark:border-zinc-800/50 px-6 sm:px-8 py-3 flex items-center justify-between transition-all duration-300">
        {/* Logo Text */}
        <div className="flex items-center">
          <Link href="/" className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-primary dark:text-[#38b000]">
              Aurora Botanical
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <Link 
            href="/shop" 
            className={`text-xs font-semibold tracking-wider uppercase transition-colors hover:text-primary ${pathname === '/shop' ? 'text-primary border-b-2 border-primary pb-0.5' : 'text-zinc-600 dark:text-zinc-400'}`}
          >
            Shop
          </Link>

          {/* Collections Megamenu Trigger */}
          <div 
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <button className="flex items-center text-xs font-semibold tracking-wider uppercase text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors focus:outline-none">
              Collections <ChevronDown className="ml-1 h-3.5 w-3.5" />
            </button>

            <AnimatePresence>
              {megaMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 mt-0 w-80 p-4 bg-white dark:bg-zinc-950 rounded-2xl shadow-xl border border-zinc-200/50 dark:border-zinc-800/50 z-50"
                >
                  <div className="grid grid-cols-1 gap-2">
                    {MOCK_CATEGORIES.map((cat) => (
                      <Link 
                        key={cat.id}
                        href={`/shop?category=${cat.slug}`}
                        className="flex flex-col p-2.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        <span className="text-sm font-heading font-semibold text-zinc-900 dark:text-zinc-100">{cat.name}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{cat.description}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link 
            href="/about" 
            className={`text-xs font-semibold tracking-wider uppercase transition-colors hover:text-primary ${pathname === '/about' ? 'text-primary border-b-2 border-primary pb-0.5' : 'text-zinc-600 dark:text-zinc-400'}`}
          >
            Story
          </Link>

          <Link 
            href="/about" 
            className={`text-xs font-semibold tracking-wider uppercase transition-colors hover:text-primary ${pathname === '/wellness' ? 'text-primary border-b-2 border-primary pb-0.5' : 'text-zinc-600 dark:text-zinc-400'}`}
          >
            Wellness
          </Link>
        </nav>

        {/* Right Control Actions */}
        <div className="flex items-center space-x-2">
          {/* Search Trigger */}
          <button 
            onClick={() => setSearchOpen(true)}
            className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-all focus:outline-none"
            aria-label="Open Search"
          >
            <Search className="h-4.5 w-4.5" />
          </button>

          {/* Theme Mode Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-all focus:outline-none"
            aria-label="Toggle Theme"
          >
            {mounted && resolvedTheme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          {/* Wishlist Link */}
          <Link 
            href="/wishlist" 
            className="relative p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-all"
            aria-label="Wishlist"
          >
            <Heart className="h-4.5 w-4.5" />
            {mounted && wishlistItems.length > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent text-[8px] font-mono font-bold text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart Drawer Trigger */}
          <button 
            onClick={() => setCartOpen(true)}
            className="relative p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-all focus:outline-none"
            aria-label="Open Cart"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            {mounted && cartItems.length > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[8px] font-mono font-bold text-white">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* User Dropdown / Auth Link */}
          <div className="relative">
            {mounted && currentUser ? (
              <button 
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-1 p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 focus:outline-none"
              >
                {currentUser.avatar_url ? (
                  <img 
                    src={currentUser.avatar_url} 
                    alt="Profile" 
                    className="h-6 w-6 rounded-full object-cover border border-zinc-200 dark:border-zinc-800"
                  />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
              </button>
            ) : (
              <Link 
                href="/auth"
                className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-all flex items-center"
              >
                <User className="h-4.5 w-4.5" />
              </Link>
            )}

                <AnimatePresence>
                  {userDropdownOpen && currentUser && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 p-2 glass-card rounded-2xl shadow-xl z-50 border border-zinc-200/50 dark:border-zinc-800/50"
                    >
                      <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800/50 mb-1">
                        <p className="text-sm font-semibold font-heading text-zinc-900 dark:text-zinc-100">{currentUser.full_name}</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 capitalize">{currentUser.role} Role</p>
                      </div>
                      
                      {currentUser.role === 'admin' && (
                        <Link 
                          href="/admin" 
                          className="flex w-full items-center px-3 py-2 text-sm rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-colors"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          <LayoutDashboard className="mr-2 h-4 w-4" /> Admin Dashboard
                        </Link>
                      )}

                      <Link 
                        href="/profile" 
                        className="flex w-full items-center px-3 py-2 text-sm rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-colors"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <User className="mr-2 h-4 w-4" /> Personal Profile
                      </Link>

                      <button 
                        onClick={handleRoleToggle}
                        className="flex w-full items-center px-3 py-2 text-sm rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-accent transition-colors text-left"
                      >
                        <Sparkles className="mr-2 h-4 w-4" /> Switch Role: {currentUser.role === 'customer' ? 'Admin' : 'Customer'}
                      </button>

                      <button 
                        onClick={handleLogout}
                        className="flex w-full items-center px-3 py-2 text-sm rounded-xl hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 transition-colors text-left border-t border-zinc-100 dark:border-zinc-800/50 mt-1 pt-2"
                      >
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 md:hidden transition-all focus:outline-none"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t bg-white dark:bg-zinc-950 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                <Link 
                  href="/shop" 
                  className="block px-3 py-2.5 rounded-xl text-base font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  SHOP ALL PRODUCTS
                </Link>
                
                <div className="border-t border-zinc-100 dark:border-zinc-900 my-2 pt-2">
                  <p className="px-3 text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-2">COLLECTIONS</p>
                  {MOCK_CATEGORIES.map((cat) => (
                    <Link 
                      key={cat.id}
                      href={`/shop?category=${cat.slug}`}
                      className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>

                <Link 
                  href="/about" 
                  className="block px-3 py-2.5 border-t border-zinc-100 dark:border-zinc-900 pt-3 text-base font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  ABOUT SRI BLOOM
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Interactive Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl glass-card border shadow-2xl p-6 z-10"
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center space-x-3 border-b pb-4">
                <Search className="h-5 w-5 text-zinc-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by brand, details, color..."
                  className="flex-1 bg-transparent text-lg text-zinc-900 dark:text-zinc-50 border-0 outline-none placeholder-zinc-400"
                  autoFocus
                />
                <button 
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-400 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>

              <div className="mt-4">
                <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">SUGGESTED SEARCHES</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Transparent earbuds', 'Titanium augmented reality', 'Developer Laptop', 'E-Ink analog dial', 'Carbon Fiber runner'].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setSearchQuery(term);
                        router.push(`/shop?search=${encodeURIComponent(term)}`);
                        setSearchOpen(false);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Interactive Cart Sliding Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-white dark:bg-zinc-950 border-l border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl flex flex-col z-10 animate-fade-in"
            >
              {/* Drawer Header */}
              <div className="flex h-20 items-center justify-between px-6 border-b">
                <div>
                  <h3 className="font-heading text-lg font-bold text-zinc-900 dark:text-zinc-100 uppercase">Your Cart</h3>
                  {mounted && cartItems.length > 0 && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items • Free shipping unlocked
                    </p>
                  )}
                </div>
                <button 
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-800 transition-colors focus:outline-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Progress Bar for Free Shipping */}
              {mounted && cartItems.length > 0 && (
                <div className="px-6 py-3.5 border-b bg-emerald-500/5 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex flex-col space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      You've unlocked free shipping!
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#005f56] dark:bg-emerald-500 w-full rounded-full transition-all duration-300" />
                  </div>
                </div>
              )}
              
              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400">
                      <ShoppingBag className="h-12 w-12" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Your bag is empty</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Discover our organic botanical formulations.</p>
                    </div>
                    <Link 
                      href="/shop" 
                      onClick={() => setCartOpen(false)}
                      className="px-6 py-3 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider transition-all"
                    >
                      BROWSE SHOP
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => {
                      const price = item.variant.price || item.product.price;
                      return (
                        <div key={`${item.productId}-${item.variantId}`} className="flex space-x-4 border-b pb-4">
                          <img 
                            src={item.product.images?.[0]?.url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=150&q=80'} 
                            alt={item.product.name} 
                            className="h-20 w-20 rounded-xl object-cover border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-sm font-heading font-bold text-zinc-950 dark:text-zinc-50 line-clamp-1">{item.product.name}</h4>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{item.variant.name}</p>
                              </div>
                              <button
                                onClick={() => useCartStore.getState().removeItem(item.productId, item.variantId)}
                                className="text-zinc-400 hover:text-red-500 p-1 transition-colors"
                                aria-label="Remove item"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              {/* Quantity selectors */}
                              <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-full">
                                <button 
                                  onClick={() => useCartStore.getState().updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                                  className="px-2.5 py-1 text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
                                >
                                  -
                                </button>
                                <span className="px-2 text-xs font-mono text-zinc-850 dark:text-zinc-150">{item.quantity}</span>
                                <button 
                                  onClick={() => useCartStore.getState().updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                                  className="px-2.5 py-1 text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
                                >
                                  +
                                </button>
                              </div>
                              <span className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-50">
                                ${(price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* YOU MIGHT ALSO LIKE (Screenshot 4) */}
                    <div className="mt-8 border-t border-zinc-150 dark:border-zinc-900 pt-6 space-y-3">
                      <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">You Might Also Like</h5>
                      <div className="grid grid-cols-2 gap-3 pb-2">
                        <div className="p-3 rounded-2xl border bg-zinc-50 dark:bg-zinc-900/40 flex flex-col justify-between space-y-2">
                          <div className="aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border">
                            <img 
                              src="https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=300&q=80" 
                              alt="Golden Glow Oil" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h6 className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-50 line-clamp-1">Golden Glow Oil</h6>
                            <span className="text-[11px] font-mono font-bold text-zinc-500">$45.00</span>
                          </div>
                          <button 
                            onClick={() => {
                              const p = mockDB.getProducts().find(x => x.slug === 'golden-glow-oil');
                              if (p && p.variants && p.variants[0]) {
                                useCartStore.getState().addItem(p, p.variants[0]);
                                toast.success('Added Golden Glow Oil');
                              }
                            }}
                            className="w-full py-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-[10px] font-bold text-primary transition-all cursor-pointer"
                          >
                            Quick Add
                          </button>
                        </div>

                        <div className="p-3 rounded-2xl border bg-zinc-50 dark:bg-zinc-900/40 flex flex-col justify-between space-y-2">
                          <div className="aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border">
                            <img 
                              src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=300&q=80" 
                              alt="Clarifying Toner" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h6 className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-50 line-clamp-1">Clarifying Toner</h6>
                            <span className="text-[11px] font-mono font-bold text-zinc-500">$38.00</span>
                          </div>
                          <button 
                            onClick={() => {
                              const p = mockDB.getProducts().find(x => x.slug === 'clarifying-toner');
                              if (p && p.variants && p.variants[0]) {
                                useCartStore.getState().addItem(p, p.variants[0]);
                                toast.success('Added Clarifying Toner');
                              }
                            }}
                            className="w-full py-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-[10px] font-bold text-primary transition-all cursor-pointer"
                          >
                            Quick Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {cartItems.length > 0 && (
                <div className="border-t p-6 bg-zinc-50 dark:bg-zinc-950 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                      <span>Subtotal</span>
                      <span className="font-mono text-zinc-950 dark:text-zinc-50">${cartTotals.subtotal.toFixed(2)}</span>
                    </div>
                    {cartTotals.discount > 0 && (
                      <div className="flex justify-between text-xs text-green-600 dark:text-green-400 font-semibold">
                        <span>Discount Applied</span>
                        <span className="font-mono">-${cartTotals.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                      <span>Shipping</span>
                      <span className="font-mono text-zinc-950 dark:text-zinc-50 font-semibold text-emerald-600 dark:text-emerald-400">
                        {cartTotals.subtotal >= 100 ? 'Free' : 'Calculated next'}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800 pt-3 text-base font-bold text-zinc-900 dark:text-zinc-50">
                      <span>Total</span>
                      <span className="font-mono">${cartTotals.subtotal.toFixed(2)}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 text-center font-medium">Taxes calculated at checkout</p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <Link 
                      href="/checkout"
                      onClick={() => setCartOpen(false)}
                      className="flex w-full items-center justify-center py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md shadow-primary/20 group"
                    >
                      Checkout <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button 
                      onClick={() => setCartOpen(false)}
                      className="flex w-full items-center justify-center py-3 rounded-full border border-zinc-250 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-semibold tracking-wide text-zinc-700 dark:text-zinc-300 transition-all cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
