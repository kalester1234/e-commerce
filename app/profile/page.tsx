'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  User, 
  ShoppingBag, 
  MapPin, 
  LogOut, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  FolderMinus,
  Calendar,
  Lock
} from 'lucide-react';
import { useCartStore } from '../../store/use-cart';
import { mockDB } from '../../lib/mock-data';
import { Order } from '../../types';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const router = useRouter();
  const clearCart = useCartStore((state) => state.clearCart);

  // States
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('current_user');
      if (stored) {
        const user = JSON.parse(stored);
        setCurrentUser(user);
        
        // Filter orders for this user (or get all if mock customer)
        const allOrders = mockDB.getOrders();
        setOrders(allOrders);
      } else {
        router.push('/auth');
      }
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    clearCart();
    toast.success('Logged out successfully');
    router.push('/');
  };

  if (!currentUser) {
    return (
      <div className="flex-1 flex items-center justify-center font-heading text-zinc-400">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin mb-3" />
        Authenticating session...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex flex-col lg:flex-row gap-10">
      
      {/* 1. Profile Sidebar details */}
      <aside className="w-full lg:w-72 space-y-6 flex-shrink-0">
        <div className="glass-card rounded-[32px] p-6 border shadow-sm text-center space-y-4">
          <div className="flex justify-center">
            {currentUser.avatar_url ? (
              <img 
                src={currentUser.avatar_url} 
                alt="Profile photo" 
                className="h-20 w-20 rounded-full object-cover border border-zinc-200 dark:border-zinc-800"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-150 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300">
                <User className="h-10 w-10 stroke-1" />
              </div>
            )}
          </div>
          
          <div>
            <h3 className="font-heading text-base font-bold text-zinc-900 dark:text-zinc-50">{currentUser.full_name}</h3>
            <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase mt-1 block">{currentUser.role} Account</span>
          </div>

          <div className="pt-4 border-t border-zinc-150 dark:border-zinc-900/60">
            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center py-2.5 rounded-full border hover:bg-red-50 dark:hover:bg-red-950/20 text-xs font-semibold text-red-650 transition-colors"
            >
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </button>
          </div>
        </div>

        {/* Address card mock */}
        <div className="glass-card rounded-[32px] p-6 border shadow-sm space-y-4">
          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-heading flex items-center">
            <MapPin className="h-4.5 w-4.5 mr-2 text-primary" /> Delivery Address
          </h4>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-mono">
            <p className="font-bold text-zinc-850 dark:text-zinc-200">Sarah Chen</p>
            <p className="mt-1">42 Wall Street</p>
            <p>New York, NY 10005</p>
            <p>United States</p>
            <p className="mt-2 font-sans font-medium text-zinc-400">+1 (555) 019-2834</p>
          </div>
        </div>
      </aside>

      {/* 2. Order History feed */}
      <main className="flex-1 bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-[36px] border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col min-h-[50vh]">
        <div className="border-b pb-4 mb-8">
          <h3 className="text-xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase">Order History</h3>
          <p className="text-xs text-zinc-400 font-mono mt-0.5">Track your transparent hardware shipments</p>
        </div>

        {orders.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 text-zinc-500 font-heading font-semibold space-y-2">
            <FolderMinus className="h-8 w-8 text-zinc-400" />
            <span>You haven't placed any orders yet</span>
            <Link href="/shop" className="mt-4 px-6 py-2 rounded-full bg-primary text-white text-xs font-bold tracking-wider">
              SHOP CATALOG
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <div 
                key={o.id}
                className="p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/20 dark:bg-zinc-950/10 hover:shadow-sm transition-all space-y-4"
              >
                <div className="flex justify-between items-center flex-wrap gap-2 border-b pb-4 dark:border-zinc-900/60">
                  <div className="space-y-0.5">
                    <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-50">ORDER ID: #{o.id}</span>
                    <p className="text-[10px] text-zinc-400 font-mono flex items-center">
                      <Calendar className="h-3 w-3 mr-1" /> {new Date(o.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      o.status === 'delivered'
                        ? 'bg-green-500/10 text-green-700 border-green-500/20'
                        : 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                    }`}>
                      {o.status}
                    </span>
                    <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-50">
                      ${o.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Items preview list */}
                <div className="space-y-2">
                  {o.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-zinc-650 font-medium">{item.product?.name || 'Sri Bloom Item'} x {item.quantity}</span>
                      <span className="font-mono text-zinc-400">${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Tracking info */}
                <div className="flex justify-between items-center border-t border-dashed pt-4 dark:border-zinc-900/60 text-xs">
                  <span className="font-mono text-zinc-400">TRACKING: <span className="font-bold text-zinc-800 dark:text-zinc-200">{o.tracking_number}</span></span>
                  <button 
                    onClick={() => toast.success('Redirecting to priority parcel carrier tracking page...')}
                    className="text-[10px] font-bold text-primary dark:text-secondary hover:underline flex items-center cursor-pointer"
                  >
                    Track Package <ExternalLink className="ml-1 h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
