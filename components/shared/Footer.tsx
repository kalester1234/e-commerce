'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-150 dark:border-zinc-900 transition-colors mt-auto py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-heading text-xl font-bold tracking-tight text-primary dark:text-[#38b000]">
                Aurora Botanical
              </span>
            </Link>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
              Elevating daily wellness through the purest expressions of nature.
            </p>
            <p className="text-xs text-zinc-400 font-medium pt-2">
              © 2024 Aurora Botanical. Crafted for Vitality.
            </p>
          </div>

          {/* Links Cols */}
          <div className="md:col-span-6 grid grid-cols-3 gap-6 sm:gap-8">
            {/* Column 1: EXPLORE */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Explore</h5>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/shop" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Journal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: SUPPORT */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Support</h5>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/about" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Shipping & Returns
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Wholesale
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: LEGAL */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Legal</h5>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/about" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-zinc-650 dark:text-zinc-355 hover:text-primary transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
}
