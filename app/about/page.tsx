import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, ShieldCheck, Leaf, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 py-20 space-y-16 flex-1 flex flex-col justify-center">
      <div className="text-center space-y-6">
        <span className="inline-flex items-center space-x-1.5 px-4.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary tracking-widest uppercase">
          <Sparkles className="h-4 w-4 text-primary animate-pulse" />
          <span>Botanical Science</span>
        </span>
        <h1 className="text-4xl sm:text-6xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight uppercase leading-none">
          Vitality & Nature
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto text-sm leading-relaxed">
          At Aurora Botanical, we believe beauty is more than appearance. We craft thoughtfully formulated cosmetics and skincare essentials that blend premium botanical care with modern performance to reveal your natural radiance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-zinc-150 dark:border-zinc-900">
        <div className="space-y-3">
          <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border text-primary w-fit">
            <Leaf className="h-5 w-5" />
          </div>
          <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-zinc-50">Botanical Purity</h4>
          <p className="text-xs text-zinc-500 leading-relaxed">
            By utilizing clean, organic plant extracts and active botanical oils, we formulate products that restore and nourish your skin barrier.
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border text-primary w-fit">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-zinc-50">Skin-Friendly</h4>
          <p className="text-xs text-zinc-500 leading-relaxed">
            All our skincare items are dermatologically tested, cruelty-free, and pH-balanced to deliver visible results without any harsh chemicals.
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border text-primary w-fit">
            <Heart className="h-5 w-5" />
          </div>
          <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-zinc-50">Accessible Luxury</h4>
          <p className="text-xs text-zinc-500 leading-relaxed">
            We make premium, laboratory-backed cosmetics affordable, so that elegant self-care is accessible to everyone’s daily routine.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-[36px] bg-primary text-white space-y-6 shadow-xl text-center">
        <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-wider">Ready to experience Aurora Botanical?</h3>
        <p className="text-xs text-zinc-100 max-w-sm mx-auto">Browse our daily serums, day creams, and gentle cleansers to discover your perfect routine.</p>
        <div className="flex justify-center pt-2">
          <Link href="/shop" className="px-8 py-3.5 rounded-full bg-white hover:bg-zinc-50 text-primary text-xs font-semibold tracking-wider flex items-center group shadow-lg">
            BROWSE CATALOG <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform text-primary" />
          </Link>
        </div>
      </div>
    </div>
  );
}
