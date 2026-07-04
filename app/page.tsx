'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <div className="w-full flex flex-col bg-zinc-50/50 dark:bg-zinc-950 transition-all">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with soft dark vignette */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80" 
            alt="Aurora Botanical Hero Shelf" 
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%] scale-102"
          />
          <div className="absolute inset-0 bg-black/15 dark:bg-black/45 backdrop-blur-[0.5px]" />
        </div>

        {/* Content Box */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-24 w-full relative z-10 flex justify-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-3xl space-y-6 flex flex-col items-center"
          >
            <span className="inline-flex items-center space-x-1.5 px-4.5 py-1.5 rounded-full bg-[#005f56]/10 dark:bg-[#38b000]/20 border border-[#005f56]/10 text-xs font-semibold tracking-wider text-primary dark:text-[#38b000] uppercase backdrop-blur-sm">
              <span>CRAFTED FOR VITALITY</span>
            </span>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-bold text-zinc-900 dark:text-white leading-[1.1] tracking-tight">
              Nature's wisdom,<br />
              distilled for you.
            </h1>

            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-xl leading-relaxed">
              Experience the restorative power of potent botanical extracts. Formulated with precision to nourish your skin and elevate your daily rituals.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href="/shop"
                className="px-8 py-4 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-widest uppercase transition-all shadow-xl shadow-primary/20"
              >
                Explore Collection
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 rounded-full border border-primary text-primary hover:bg-primary/5 dark:text-[#38b000] dark:border-[#38b000] text-xs font-bold tracking-widest uppercase transition-all"
              >
                Our Philosophy
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Curated Collections Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-zinc-950 dark:text-zinc-50 uppercase tracking-wide">
              Curated Collections
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md leading-relaxed">
              Discover synergistic blends designed for specific wellness intentions.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center text-xs font-bold tracking-widest text-primary dark:text-[#38b000] hover:underline uppercase group"
          >
            View All <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Collections asymmetrical grid matching Screenshot 1 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Card 1: Left (Radiance) - Span 7 */}
          <div className="md:col-span-7 space-y-6">
            <Link 
              href="/shop?category=serums" 
              className="group block relative aspect-[4/3] overflow-hidden rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-md hover:shadow-xl transition-all duration-500 bg-zinc-100 dark:bg-zinc-900"
            >
              <Image 
                src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80" 
                alt="The Awakening Ritual" 
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover transition duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-500" />
            </Link>
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold tracking-widest text-[#005f56] dark:text-[#38b000] uppercase">
                01 / Radiance
              </span>
              <h3 className="font-heading text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                The Awakening Ritual
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Vitamin-rich citrus and energizing botanicals to illuminate dull complexions and invigorate the senses.
              </p>
            </div>
          </div>

          {/* Card 2: Right (Serenity) - Span 5 */}
          <div className="md:col-span-5 space-y-6 md:mt-12">
            <Link 
              href="/shop?category=elixirs" 
              className="group block relative aspect-square overflow-hidden rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-md hover:shadow-xl transition-all duration-500 bg-zinc-100 dark:bg-zinc-900"
            >
              <Image 
                src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80" 
                alt="Deep Calm Regimen" 
                fill
                sizes="(max-width: 768px) 100vw, 35vw"
                className="object-cover transition duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-500" />
            </Link>
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest text-[#005f56] dark:text-[#38b000] uppercase">
                02 / Serenity
              </span>
              <h3 className="font-heading text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                Deep Calm Regimen
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Soothing chamomile and adaptogenic herbs to reduce redness and promote a tranquil state of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp support widget */}
      <div className="fixed right-6 bottom-6 z-40 md:right-8">
        <a 
          href="https://wa.me/919999999999" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#005f56] hover:bg-primary-dark text-white shadow-xl shadow-[#005f56]/20 transition-transform duration-300 hover:scale-105 active:scale-95 group relative cursor-pointer"
        >
          <MessageCircle className="h-6 w-6 animate-pulse" />
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-semibold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase tracking-wider shadow-md whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
