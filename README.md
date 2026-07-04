# ÆTHER | Premium AI-Powered Luxury E-Commerce Platform

Welcome to the production-ready code repository for **Æther**, a high-end luxury e-commerce platform built using modern React, Next.js, and Supabase. 

This storefront is styled to match top tech-luxury brands (such as Apple, Nothing, Nike, and Stripe), featuring responsive layouts, fluid micro-interactions, dark/light modes, and a simulated conversational AI shopping assistant.

---

## 🚀 Tech Stack

- **Core Framework**: [Next.js 16 (App Router)](https://nextjs.org/) + [React 19](https://react.dev/)
- **Programming Language**: [TypeScript](https://www.typescriptlang.org/) (Strict compiler type checks)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first configuration variables)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) (With persistent LocalStorage middleware)
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest) & Next.js Server Actions
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (Fluid transitions and float physics)
- **Alerts & Toast**: [React Hot Toast](https://react-hot-toast.com/)
- **Backend & Database**: [Supabase](https://supabase.com/) (PostgreSQL schema & Row Level Security)

---

## 💎 Features

1. **Luxury Visual Aesthetic**: High-quality typography (Space Grotesk headings, Inter body, JetBrains Mono numbers) with glassmorphic cards, mesh gradients, and dark mode.
2. **AI Concierge Chatbot**: Chat drawer offering conversational product query resolution, automated review summaries, and promo code recommendations.
3. **Simulated 360° Product Rotator**: Allows customers to rotate products 360 degrees.
4. **Multiphase Checkout Stepper**: 4-phase checkout flow including Address inputs, Shipping methods, and mock payment gateway selectors (Stripe, Razorpay, COD).
5. **Interactive Reviews & Ratings**: Submit product star ratings and review text directly, instantly updating aggregate ratings.
6. **Unified Mocking Architecture**: If Supabase environment credentials are not present, the codebase automatically falls back to an interactive local database powered by LocalStorage, allowing full checkout, review additions, and admin dashboard CRUD out-of-the-box.
7. **SEO Optimization**: Fully optimized Metadata headers, OG tags, dynamic sitemaps, and strict `robots.txt` crawler rules.
8. **Enterprise Admin Dashboard**: Metric cards, interactive sales graph charts, Products CRUD operations, Order workflow status modifications, and Coupons creations.

---

## 🛠️ Folder Structure

```
├── app/                  # Next.js App Router folders & pages
│   ├── about/            # Story overview
│   ├── admin/            # Dashboard Analytics & Products CRUD
│   ├── auth/             # Sign-In & Registration forms
│   ├── cart/             # Shopping Cart details & coupons
│   ├── checkout/         # Stepper checkout process
│   ├── product/          # [slug] dynamic product details
│   ├── profile/          # User profiles & order lists
│   ├── shop/             # Sidebar filters browser catalog
│   ├── wishlist/         # Saved items catalog
│   ├── globals.css       # Tailwind CSS v4 variables
│   ├── layout.tsx        # Global html layout & Font bindings
│   ├── page.tsx          # Luxury landing page
│   ├── robots.ts         # SEO Robots rules
│   └── sitemap.ts        # Dynamic sitemap indexer
├── components/           # UI elements structured by module
│   ├── product/          # ProductCard & ProductDetailsClient
│   └── shared/           # Navbar, Footer, Providers, and AIAssistant
├── lib/                  # Helper utilities and Database connections
│   ├── mock-data.ts      # LocalStorage mock database & CRUD
│   └── supabase-client.ts# Supabase client connector
├── store/                # Zustand client state stores
│   ├── use-cart.ts       # Cart adding/removing, discount subtotaling
│   ├── use-theme.ts      # Theme mode selectors
│   └── use-wishlist.ts   # Saved items toggles
├── supabase/             # SQL migrations for live deployments
│   └── migrations/       # Normalized tables, RLS rules and triggers
└── types/                # Strict TypeScript interface indexes
```

---

## 📦 Getting Started

### 1. Prerequisite Installations
Ensure you have **Node.js v18+** and **npm v9+** installed on your workstation.

### 2. Install Project Dependencies
Run a clean installation of all package layers:
```bash
npm install
```

### 3. Start Local Development Server
Execute the Next.js local server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) on your browser to view the live storefront.

### 4. Build Production Target Bundle
Perform strict type-checks, audits, and bundles:
```bash
npm run build
```

---

## 🔌 Connecting to Live Supabase Backend

1. Create a free project at [Supabase Console](https://supabase.com).
2. Navigate to **SQL Editor** inside your Supabase project dashboard, copy the SQL migration script located at `supabase/migrations/20260704000000_init_schema.sql`, and execute it to provision all tables, columns, Row Level Security policies, and timestamp triggers.
3. Rename the `.env.example` file in the workspace root to `.env.local` and substitute your actual API credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. Restart your development server. The `isSupabaseConfigured` flag will resolve to `true`, and the application client actions will sync with your live Supabase database.
