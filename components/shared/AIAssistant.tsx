'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  ArrowRight,
  RefreshCw,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockDB } from '../../lib/mock-data';
import { Product } from '../../types';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  products?: Product[];
  actionLink?: { label: string; url: string };
  created_at: Date;
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Welcome to Sri Bloom. I am your AI Skincare Concierge. Tell me what product or routine you are looking for today, or ask me for personalized recommendations.",
      created_at: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      created_at: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    // Simulate AI thinking and reply matching
    setTimeout(() => {
      const query = textToSend.toLowerCase();
      let replyText = "I didn't quite capture that. I can search our botanical serums, day creams, gentle cleansers, rosewater toners, recovery masks, face oils, or discount coupons. What would you like to explore?";
      let products: Product[] = [];
      let actionLink: { label: string; url: string } | undefined = undefined;

      const allProducts = mockDB.getProducts();

      if (query.includes('serum') || query.includes('botanical') || query.includes('brighten')) {
        const prod = allProducts.find(p => p.slug === 'serum');
        if (prod) {
          products = [prod];
          replyText = "Here is the Sri Bloom Botanical Serum. Formulated with hyaluronic acid, green tea extract, and Vitamin C for a bright, healthy glow.";
        }
      } else if (query.includes('cream') || query.includes('moisturizer') || query.includes('day')) {
        const prod = allProducts.find(p => p.slug === 'day-cream');
        if (prod) {
          products = [prod];
          replyText = "The Sri Bloom Day Cream protects your skin barrier with ceramides and chamomile, providing deep all-day hydration.";
        }
      } else if (query.includes('cleanse') || query.includes('wash') || query.includes('gentle')) {
        const prod = allProducts.find(p => p.slug === 'cleanser');
        if (prod) {
          products = [prod];
          replyText = "Our Gentle Cleanser is a pH-balanced, non-foaming wash that lifts impurities without stripping your skin's natural oils.";
        }
      } else if (query.includes('toner') || query.includes('rose') || query.includes('spray')) {
        const prod = allProducts.find(p => p.slug === 'rosewater-toner');
        if (prod) {
          products = [prod];
          replyText = "The Rosewater Toner is distilled with organic witch hazel to balance pH levels and tighten pores.";
        }
      } else if (query.includes('mask') || query.includes('recovery') || query.includes('sleep')) {
        const prod = allProducts.find(p => p.slug === 'hydrating-mask');
        if (prod) {
          products = [prod];
          replyText = "Our Hydrating Recovery Mask is an overnight treatment formulated with squalane and honey to restore skin elasticity.";
        }
      } else if (query.includes('oil') || query.includes('rosehip') || query.includes('marula')) {
        const prod = allProducts.find(p => p.slug === 'face-oil');
        if (prod) {
          products = [prod];
          replyText = "The Botanical Face Oil is a premium blend of rosehip, argan, and marula oils for a non-greasy dewy finish.";
        }
      } else if (query.includes('coupon') || query.includes('discount') || query.includes('promo') || query.includes('code')) {
        replyText = "We have active discounts! Try applying 'LUXURY10' for 10% off purchases above $100, or 'WELCOME50' for a flat $50 discount on orders over $300.";
        actionLink = { label: 'Go to Shop Feed', url: '/shop' };
      } else if (query.includes('recommend') || query.includes('best') || query.includes('featured') || query.includes('gift')) {
        products = allProducts.filter(p => p.is_featured || p.is_best_seller).slice(0, 2);
        replyText = "I highly recommend our featured daily essentials: Sri Bloom Botanical Serum and Gentle Cleanser. They represent our finest premium formulas.";
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('welcome')) {
        replyText = "Greetings. I am here to assist your botanical shopping journey. Would you like me to recommend products, explain ingredients, or search for discounts?";
      }

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        products: products.length > 0 ? products : undefined,
        actionLink,
        created_at: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 900);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  return (
    <>
      {/* Floating Sparkles Trigger Button */}
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-primary hover:bg-primary-dark text-white shadow-xl shadow-primary/35 flex items-center justify-center cursor-pointer group focus:outline-none"
      >
        <Sparkles className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-28 group-hover:ml-2 text-xs font-semibold tracking-wider transition-all duration-300 uppercase whitespace-nowrap">
          AI Concierge
        </span>
      </motion.button>

      {/* Sliding Dialog Drawer */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
            {/* Dark Overlay background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/30 pointer-events-auto backdrop-blur-[1px]"
            />

            {/* Sidebar Body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-white dark:bg-zinc-950 border-l border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl flex flex-col pointer-events-auto"
            >
              {/* Drawer Header */}
              <div className="flex h-20 items-center justify-between px-6 border-b">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-zinc-900 dark:text-zinc-100">SRI BLOOM ASSISTANT</h3>
                    <p className="text-[10px] text-green-500 font-mono tracking-wider">ONLINE CONCIERGE</p>
                  </div>
                </div>
                <button 
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors focus:outline-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Chat Log Body */}
              <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-4"
              >
                {messages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className="flex items-start space-x-2.5 max-w-[85%]">
                      {msg.sender === 'ai' && (
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 mt-1">
                          <Bot className="h-4 w-4" />
                        </div>
                      )}
                      <div className="flex flex-col space-y-1">
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.sender === 'user' 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 rounded-tl-none'
                        }`}>
                          {msg.text}
                          
                          {/* Action links */}
                          {msg.actionLink && (
                            <Link 
                              href={msg.actionLink.url}
                              onClick={() => setOpen(false)}
                              className="mt-2.5 flex items-center text-xs font-semibold text-primary dark:text-secondary hover:underline"
                            >
                              {msg.actionLink.label} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                            </Link>
                          )}
                        </div>

                        {/* Clickable Recommended Product Cards inside Chat */}
                        {msg.products && (
                          <div className="mt-2 space-y-2">
                            {msg.products.map(product => (
                              <Link 
                                key={product.id}
                                href={`/product/${product.slug}`}
                                onClick={() => setOpen(false)}
                                className="flex items-center p-2.5 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                              >
                                <img 
                                  src={product.images?.[0]?.url} 
                                  alt={product.name} 
                                  className="h-12 w-12 rounded-lg object-cover bg-zinc-50 dark:bg-zinc-900 border"
                                />
                                <div className="ml-3 flex-1">
                                  <h4 className="text-xs font-semibold font-heading text-zinc-900 dark:text-zinc-100 line-clamp-1">{product.name}</h4>
                                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">${product.price.toFixed(2)}</span>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Loader */}
                {loading && (
                  <div className="flex justify-start">
                    <div className="flex items-center space-x-2 text-zinc-400 bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5 rounded-2xl rounded-tl-none text-xs">
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      <span>Consulting botanical formulas...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Suggestions quick tags */}
              {messages.length === 1 && (
                <div className="px-6 py-2.5 bg-zinc-55/30 dark:bg-zinc-950 border-t flex flex-col space-y-2">
                  <p className="text-[10px] font-semibold text-zinc-400 tracking-wider uppercase flex items-center">
                    <Info className="h-3.5 w-3.5 mr-1" /> Quick suggestions
                  </p>
                  <div className="flex flex-col space-y-1.5 pb-2">
                    {[
                      'Show me the botanical serum',
                      'Do you have a gentle skin cleanser?',
                      'Recommend a day cream',
                      'Show active discount codes'
                    ].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-left px-3 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-xs text-zinc-700 dark:text-zinc-300 transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Form Input Drawer Footer */}
              <div className="border-t p-4 bg-zinc-50 dark:bg-zinc-950">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend(inputValue);
                  }}
                  className="flex items-center space-x-2"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask AI shopping concierge..."
                    className="flex-1 px-4 py-3 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 focus:border-primary transition-all"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim() || loading}
                    className="p-3 rounded-full bg-primary disabled:opacity-50 text-white shadow-md shadow-primary/20 hover:bg-primary-dark transition-all focus:outline-none"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
