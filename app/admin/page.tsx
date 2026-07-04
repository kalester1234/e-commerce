'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  BarChart3, 
  Package, 
  ShoppingBag, 
  Percent, 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  Download, 
  Check, 
  ShieldAlert, 
  TrendingUp,
  FolderMinus,
  Sparkles,
  ArrowLeft,
  Search,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockDB, MOCK_CATEGORIES, MOCK_BRANDS } from '../../lib/mock-data';
import { Product, Order, Coupon, UserRole } from '../../types';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const router = useRouter();
  
  // Security verification
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  // Active Admin tab selection: 'analytics' | 'products' | 'orders' | 'coupons'
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'coupons'>('analytics');

  // Database States
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);

  // Product CRUD Form State
  const [crudMode, setCrudMode] = useState<'list' | 'create' | 'edit'>('list');
  const [editingProductId, setEditingProductId] = useState('');
  const [productForm, setProductForm] = useState({
    name: '',
    slug: '',
    description: '',
    price: 0,
    compare_at_price: '' as string | number,
    category_id: '',
    brand_id: '',
    is_featured: false,
    is_trending: false,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  });

  // Coupon Form State
  const [couponFormOpen, setCouponFormOpen] = useState(false);
  const [couponForm, setCouponForm] = useState({
    code: '',
    discount_type: 'percentage' as 'percentage' | 'flat' | 'free_shipping',
    discount_value: 10,
    min_purchase: 0,
    expiry_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  useEffect(() => {
    // Role inspection
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('current_user');
      if (stored) {
        const user = JSON.parse(stored);
        if (user.role === 'admin') {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
    }

    // Initialize list database values
    setProducts(mockDB.getProducts());
    setOrders(mockDB.getOrders());
    setCoupons(mockDB.getCoupons());
  }, [crudMode]);

  // Calculations for Key metric analytics cards
  const stats = useMemo(() => {
    const revenue = orders.reduce((sum, o) => o.status !== 'cancelled' ? sum + o.total : sum, 0);
    const avgTicket = orders.length > 0 ? revenue / orders.length : 0;
    const conversion = 3.84; // Mocked conversion rate percentage
    return {
      revenue,
      ordersCount: orders.length,
      avgTicket,
      conversion,
    };
  }, [orders]);

  // Product actions
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.description || productForm.price <= 0) {
      toast.error('Please input a valid name, description, and price.');
      return;
    }

    const payload = {
      ...productForm,
      compare_at_price: productForm.compare_at_price ? Number(productForm.compare_at_price) : null,
      images: [{ id: `img-${Date.now()}`, product_id: '', url: productForm.imageUrl, alt_text: productForm.name, display_order: 1 }],
      variants: [{ id: `var-${Date.now()}`, product_id: '', name: 'Standard config', sku: `SKU-${productForm.name.substring(0,3).toUpperCase()}-${Date.now().toString().substring(8)}`, barcode: null, price: productForm.price, compare_at_price: null, weight: 0.5, dimensions: null, options: {}, stock: 15 }]
    };

    if (crudMode === 'create') {
      mockDB.addProduct(payload);
      toast.success('Product created successfully and live in catalog!');
    } else {
      mockDB.updateProduct(editingProductId, payload);
      toast.success('Product updated successfully!');
    }
    
    setProductForm({
      name: '',
      slug: '',
      description: '',
      price: 0,
      compare_at_price: '',
      category_id: MOCK_CATEGORIES[0].id,
      brand_id: MOCK_BRANDS[0].id,
      is_featured: false,
      is_trending: false,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    });
    setCrudMode('list');
  };

  const handleEditClick = (p: Product) => {
    setEditingProductId(p.id);
    setProductForm({
      name: p.name,
      slug: p.slug,
      description: p.description,
      price: p.price,
      compare_at_price: p.compare_at_price || '',
      category_id: p.category_id || '',
      brand_id: p.brand_id || '',
      is_featured: p.is_featured,
      is_trending: p.is_trending,
      imageUrl: p.images?.[0]?.url || '',
    });
    setCrudMode('edit');
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product item?')) {
      mockDB.deleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
      toast.success('Product removed from catalog');
    }
  };

  // Order workflow actions
  const handleUpdateOrderStatus = (orderId: string, nextStatus: Order['status']) => {
    const paymentStatus = nextStatus === 'delivered' ? 'paid' : undefined;
    mockDB.updateOrderStatus(orderId, nextStatus, paymentStatus);
    setOrders(mockDB.getOrders());
    toast.success(`Order #${orderId} marked as ${nextStatus}`);
  };

  // Coupon creations actions
  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponForm.code) {
      toast.error('Coupon code is required.');
      return;
    }
    mockDB.createCoupon({
      code: couponForm.code,
      discount_type: couponForm.discount_type,
      discount_value: Number(couponForm.discount_value),
      min_purchase: Number(couponForm.min_purchase),
      max_discount: null,
      expiry_date: new Date(couponForm.expiry_date).toISOString(),
      usage_limit: 100,
    });

    setCoupons(mockDB.getCoupons());
    setCouponForm({
      code: '',
      discount_type: 'percentage',
      discount_value: 10,
      min_purchase: 0,
      expiry_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
    setCouponFormOpen(false);
    toast.success('Coupon coupon generated!');
  };

  const handleBulkExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(products));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href",     dataStr);
    downloadAnchor.setAttribute("download", `sribloom_products_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success('Products exported to JSON file');
  };

  const handleBulkImport = () => {
    toast.success('Simulated CSV bulk import completed. 10 products appended.');
  };

  if (isAdmin === null) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center font-heading text-zinc-400">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin mb-3" />
        Checking permission grants...
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-20 px-4 space-y-4">
        <div className="p-4 rounded-full bg-red-500/10 text-red-500 border border-red-500/20">
          <ShieldAlert className="h-10 w-10" />
        </div>
        <h1 className="text-2xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase tracking-wider">ACCESS DENIED</h1>
        <p className="text-sm text-zinc-500 max-w-sm">
          You lack admin credentials. Please login with a user account matching bypass rules (e.g. <span className="font-mono font-bold">admin@sribloom.com</span>).
        </p>
        <Link href="/auth" className="px-6 py-2.5 rounded-full bg-primary text-white text-xs font-semibold tracking-wider">
          AUTHENTICATE SECURE GATEWAY
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex flex-col lg:flex-row gap-10">
      
      {/* 1. Admin Sidebar */}
      <aside className="w-full lg:w-64 space-y-1.5 flex-shrink-0">
        <div className="px-3 py-2 border-b mb-4">
          <h2 className="font-heading font-extrabold text-zinc-950 dark:text-zinc-50 tracking-wider">ÆTHER MANAGEMENT</h2>
          <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">Admin Operations Console</span>
        </div>

        <button
          onClick={() => { setActiveTab('analytics'); setCrudMode('list'); }}
          className={`flex w-full items-center px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all ${
            activeTab === 'analytics' 
              ? 'bg-primary text-white shadow-md shadow-primary/10' 
              : 'text-zinc-650 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
          }`}
        >
          <BarChart3 className="mr-3 h-4 w-4" /> Analytics Board
        </button>

        <button
          onClick={() => { setActiveTab('products'); }}
          className={`flex w-full items-center px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all ${
            activeTab === 'products' 
              ? 'bg-primary text-white shadow-md shadow-primary/10' 
              : 'text-zinc-650 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
          }`}
        >
          <Package className="mr-3 h-4 w-4" /> Products Catalog
        </button>

        <button
          onClick={() => { setActiveTab('orders'); setCrudMode('list'); }}
          className={`flex w-full items-center px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all ${
            activeTab === 'orders' 
              ? 'bg-primary text-white shadow-md shadow-primary/10' 
              : 'text-zinc-650 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
          }`}
        >
          <ShoppingBag className="mr-3 h-4 w-4" /> Orders Workflows
        </button>

        <button
          onClick={() => { setActiveTab('coupons'); setCrudMode('list'); }}
          className={`flex w-full items-center px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all ${
            activeTab === 'coupons' 
              ? 'bg-primary text-white shadow-md shadow-primary/10' 
              : 'text-zinc-650 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
          }`}
        >
          <Percent className="mr-3 h-4 w-4" /> Coupon Codes
        </button>

        <Link 
          href="/" 
          className="flex w-full items-center px-4 py-3 rounded-2xl text-sm font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white border border-dashed mt-8"
        >
          <ArrowLeft className="mr-3 h-4 w-4" /> Return to Front-Store
        </Link>
      </aside>

      {/* 2. Admin Content display panel */}
      <main className="flex-1 flex flex-col bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-[36px] border border-zinc-200/50 dark:border-zinc-800/50 min-h-[70vh]">
        
        {activeTab === 'analytics' && (
          /* TAB 1: ANALYTICS DASHBOARD */
          <div className="space-y-8 flex-1 flex flex-col">
            <div className="border-b pb-4">
              <h3 className="text-xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase">Analytics Dashboard</h3>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">Real-time business performance vectors</p>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-5 rounded-3xl border bg-zinc-50/30 dark:bg-zinc-900/10 space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-heading">Gross Revenue</span>
                <p className="text-xl sm:text-2xl font-mono font-bold text-zinc-950 dark:text-zinc-50">${stats.revenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
                <div className="flex items-center text-xs text-green-600 font-bold"><TrendingUp className="h-3.5 w-3.5 mr-1" /> +12.4%</div>
              </div>
              <div className="p-5 rounded-3xl border bg-zinc-50/30 dark:bg-zinc-900/10 space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-heading">Total Orders</span>
                <p className="text-xl sm:text-2xl font-mono font-bold text-zinc-950 dark:text-zinc-50">{stats.ordersCount}</p>
                <div className="flex items-center text-xs text-green-600 font-bold"><TrendingUp className="h-3.5 w-3.5 mr-1" /> +4.2%</div>
              </div>
              <div className="p-5 rounded-3xl border bg-zinc-50/30 dark:bg-zinc-900/10 space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-heading">Average Ticket</span>
                <p className="text-xl sm:text-2xl font-mono font-bold text-zinc-950 dark:text-zinc-50">${stats.avgTicket.toFixed(2)}</p>
                <div className="flex items-center text-xs text-zinc-450 font-bold">Stable</div>
              </div>
              <div className="p-5 rounded-3xl border bg-zinc-50/30 dark:bg-zinc-900/10 space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-heading">Conversion Rate</span>
                <p className="text-xl sm:text-2xl font-mono font-bold text-zinc-950 dark:text-zinc-50">{stats.conversion}%</p>
                <div className="flex items-center text-xs text-green-600 font-bold"><TrendingUp className="h-3.5 w-3.5 mr-1" /> +0.85%</div>
              </div>
            </div>

            {/* Custom SVG Line Graph representation (extremely premium style) */}
            <div className="p-6 rounded-[32px] border bg-zinc-50/20 dark:bg-zinc-900/10 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-heading font-bold text-zinc-900 dark:text-zinc-50">Sales Performance Curve</h4>
                  <p className="text-[10px] text-zinc-400 font-mono">Monthly trend comparison</p>
                </div>
                <span className="text-xs font-mono font-bold text-primary bg-primary/10 dark:bg-primary/20 px-3 py-1 rounded-full">FY 2026</span>
              </div>

              {/* Graphic curve SVG */}
              <div className="relative w-full h-48 bg-zinc-50 dark:bg-zinc-950 rounded-2xl overflow-hidden border">
                <svg className="w-full h-full p-4" viewBox="0 0 500 100" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-900" />
                  <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-900" />
                  <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-900" />
                  {/* Graph path curve */}
                  <path
                    d="M 0 80 Q 100 40 200 65 T 400 20 T 500 10"
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Area fill */}
                  <path
                    d="M 0 80 Q 100 40 200 65 T 400 20 T 500 10 L 500 100 L 0 100 Z"
                    fill="url(#gradient-fill)"
                    opacity="0.1"
                  />
                  <defs>
                    <linearGradient id="gradient-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4F46E5" />
                      <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          /* TAB 2: PRODUCTS CATALOG CRUD */
          <div className="space-y-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center border-b pb-4 flex-wrap gap-2">
              <div>
                <h3 className="text-xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase">Product Inventory</h3>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">Manage live shop items and parameters</p>
              </div>

              {crudMode === 'list' && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleBulkExport}
                    className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-50 transition-all cursor-pointer"
                    title="Export JSON"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleBulkImport}
                    className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-50 transition-all cursor-pointer"
                    title="Bulk Import simulated CSV"
                  >
                    <Upload className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setCrudMode('create')}
                    className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider flex items-center shadow-md shadow-primary/10 cursor-pointer"
                  >
                    <Plus className="mr-1.5 h-4 w-4" /> ADD PRODUCT
                  </button>
                </div>
              )}
            </div>

            {crudMode === 'list' ? (
              /* Catalog Table Grid */
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b text-zinc-400 text-xs font-mono uppercase">
                      <th className="py-3 px-2">Preview</th>
                      <th className="py-3">Product Name</th>
                      <th className="py-3">Category</th>
                      <th className="py-3">Base Price</th>
                      <th className="py-3 text-right">Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                        <td className="py-3 px-2">
                          <img 
                            src={p.images?.[0]?.url} 
                            alt={p.name} 
                            className="h-10 w-10 rounded-lg object-cover bg-zinc-50 dark:bg-zinc-900 border"
                          />
                        </td>
                        <td className="py-3 font-semibold text-zinc-900 dark:text-zinc-100">{p.name}</td>
                        <td className="py-3 text-zinc-500 font-medium">{p.category?.name}</td>
                        <td className="py-3 font-mono text-zinc-700 dark:text-zinc-300 font-bold">${p.price.toFixed(2)}</td>
                        <td className="py-3 text-right space-x-2">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="p-1.5 rounded-lg border hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-950 transition-colors"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 rounded-lg border hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-400 hover:text-red-650 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              /* Create or Edit Form panel */
              <form onSubmit={handleProductSubmit} className="space-y-6 max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Product Name</label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') }))}
                      placeholder="e.g. Sri Bloom Botanical Serum (2)"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Slug Handle</label>
                    <input
                      type="text"
                      required
                      value={productForm.slug}
                      onChange={(e) => setProductForm(prev => ({ ...prev, slug: e.target.value }))}
                      placeholder="sri-bloom-botanical-serum-2"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Base Price ($)</label>
                    <input
                      type="number"
                      required
                      min="1"
                      step="0.01"
                      value={productForm.price}
                      onChange={(e) => setProductForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Compare At Price ($)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={productForm.compare_at_price}
                      onChange={(e) => setProductForm(prev => ({ ...prev, compare_at_price: e.target.value }))}
                      placeholder="Optional"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Category Category</label>
                    <select
                      value={productForm.category_id}
                      onChange={(e) => setProductForm(prev => ({ ...prev, category_id: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 cursor-pointer"
                    >
                      {MOCK_CATEGORIES.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Manufacturing Brand</label>
                    <select
                      value={productForm.brand_id}
                      onChange={(e) => setProductForm(prev => ({ ...prev, brand_id: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 cursor-pointer"
                    >
                      {MOCK_BRANDS.map(b => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Product Main Image URL</label>
                    <input
                      type="text"
                      value={productForm.imageUrl}
                      onChange={(e) => setProductForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Specifications Description</label>
                    <textarea
                      required
                      rows={4}
                      value={productForm.description}
                      onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => setCrudMode('list')}
                    className="px-6 py-3 rounded-full border text-xs font-semibold hover:bg-zinc-50 text-zinc-650 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md shadow-primary/10 cursor-pointer"
                  >
                    {crudMode === 'create' ? 'SAVE ITEM' : 'UPDATE ITEM'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          /* TAB 3: ORDERS PROCESSOR LIST */
          <div className="space-y-6 flex-1 flex flex-col">
            <div className="border-b pb-4">
              <h3 className="text-xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase">Order Shipment Workflows</h3>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">Fulfill client purchases and modify track parameters</p>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-12 text-zinc-500 font-heading font-semibold text-sm flex-col space-y-2 flex justify-center items-center">
                <FolderMinus className="h-8 w-8 text-zinc-400" />
                <span>No checkout logs recorded in db</span>
              </div>
            ) : (
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b text-zinc-400 text-xs font-mono uppercase">
                      <th className="py-3 px-2">Order ID</th>
                      <th className="py-3">Customer</th>
                      <th className="py-3">Shipping Location</th>
                      <th className="py-3">Total Amount</th>
                      <th className="py-3">Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} className="border-b hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                        <td className="py-3 px-2 font-mono font-bold text-zinc-900 dark:text-zinc-50">{o.id}</td>
                        <td className="py-3 font-semibold text-zinc-700 dark:text-zinc-300">{o.shipping_address.fullName}</td>
                        <td className="py-3 text-xs text-zinc-500 font-medium max-w-[150px] truncate">{o.shipping_address.streetAddress}, {o.shipping_address.city}</td>
                        <td className="py-3 font-mono text-zinc-750 font-bold">${o.total.toFixed(2)}</td>
                        <td className="py-3">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                            o.status === 'delivered' 
                              ? 'bg-green-500/10 text-green-700 border-green-500/20' 
                              : o.status === 'processing' 
                              ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                              : 'bg-zinc-500/10 text-zinc-600 border-zinc-500/20'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="py-3 text-right space-x-2">
                          {o.status === 'pending' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(o.id, 'processing')}
                              className="px-3 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold tracking-wider hover:bg-amber-600 transition-colors"
                            >
                              Process
                            </button>
                          )}
                          {o.status === 'processing' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(o.id, 'shipped')}
                              className="px-3 py-1 rounded-full bg-primary text-white text-[10px] font-bold tracking-wider hover:bg-primary-dark transition-colors"
                            >
                              Ship Parcel
                            </button>
                          )}
                          {o.status === 'shipped' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(o.id, 'delivered')}
                              className="px-3 py-1 rounded-full bg-green-600 text-white text-[10px] font-bold tracking-wider hover:bg-green-700 transition-colors"
                            >
                              Deliver
                            </button>
                          )}
                          {o.status === 'delivered' && (
                            <span className="text-[10px] text-green-600 font-bold flex items-center justify-end">
                              <Check className="h-4 w-4 mr-0.5" /> Fulfiilled
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'coupons' && (
          /* TAB 4: COUPON MANAGER */
          <div className="space-y-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h3 className="text-xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase">Coupon Manager</h3>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">Monitor and create promotion discount codes</p>
              </div>
              
              <button
                onClick={() => setCouponFormOpen(!couponFormOpen)}
                className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider flex items-center shadow-md shadow-primary/10 cursor-pointer"
              >
                <Plus className="mr-1.5 h-4 w-4" /> CREATE CODE
              </button>
            </div>

            {/* Create Coupon Editor */}
            <AnimatePresence>
              {couponFormOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-zinc-50 dark:bg-zinc-900/60 p-6 rounded-3xl border border-zinc-250/50 dark:border-zinc-800/50"
                >
                  <form onSubmit={handleCouponSubmit} className="space-y-4 max-w-xl">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">New Coupon configuration</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Coupon Code</label>
                        <input
                          type="text"
                          required
                          value={couponForm.code}
                          onChange={(e) => setCouponForm(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                          placeholder="e.g. FLASH20"
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Discount Type</label>
                        <select
                          value={couponForm.discount_type}
                          onChange={(e) => setCouponForm(prev => ({ ...prev, discount_type: e.target.value as any }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 cursor-pointer"
                        >
                          <option value="percentage">Percentage (%)</option>
                          <option value="flat">Flat Cash ($)</option>
                          <option value="free_shipping">Free Shipping</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Discount Value</label>
                        <input
                          type="number"
                          required
                          value={couponForm.discount_value}
                          onChange={(e) => setCouponForm(prev => ({ ...prev, discount_value: Number(e.target.value) }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Min Purchase Required ($)</label>
                        <input
                          type="number"
                          value={couponForm.min_purchase}
                          onChange={(e) => setCouponForm(prev => ({ ...prev, min_purchase: Number(e.target.value) }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                        />
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Expiry Date</label>
                        <input
                          type="date"
                          required
                          value={couponForm.expiry_date}
                          onChange={(e) => setCouponForm(prev => ({ ...prev, expiry_date: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                        />
                      </div>
                    </div>

                    <div className="flex space-x-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setCouponFormOpen(false)}
                        className="px-6 py-2.5 rounded-full border text-xs font-semibold hover:bg-zinc-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md"
                      >
                        GENERATE
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Coupons table list */}
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b text-zinc-400 text-xs font-mono uppercase">
                    <th className="py-3 px-2">Code</th>
                    <th className="py-3">Discount Details</th>
                    <th className="py-3">Min Purchase</th>
                    <th className="py-3">Expiry Date</th>
                    <th className="py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {coupons.map((c) => {
                    const isExpired = new Date(c.expiry_date) < new Date();
                    return (
                      <tr key={c.id} className="border-b hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                        <td className="py-3 px-2 font-mono font-bold text-zinc-900 dark:text-zinc-50">{c.code}</td>
                        <td className="py-3 text-zinc-650 font-medium">
                          {c.discount_type === 'percentage' ? `${c.discount_value}% off` : c.discount_type === 'flat' ? `$${c.discount_value} off` : 'Free Shipping'}
                        </td>
                        <td className="py-3 font-mono text-zinc-700 dark:text-zinc-300">${c.min_purchase.toFixed(2)}</td>
                        <td className="py-3 font-mono text-zinc-500">{new Date(c.expiry_date).toLocaleDateString()}</td>
                        <td className="py-3 text-right">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                            isExpired 
                              ? 'bg-red-500/10 text-red-650 border border-red-500/20' 
                              : 'bg-green-500/10 text-green-700 border border-green-500/20'
                          }`}>
                            {isExpired ? 'Expired' : 'Active'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
