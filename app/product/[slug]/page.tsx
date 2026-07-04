import React from 'react';
import { Metadata } from 'next';
import { mockDB } from '../../../lib/mock-data';
import ProductDetailsClient from '../../../components/product/ProductDetailsClient';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = mockDB.getProductBySlug(slug);
  
  if (!product) {
    return {
      title: 'Product Not Found | ÆTHER',
    };
  }

  return {
    title: `${product.name} | ÆTHER Premium Hardware`,
    description: product.description,
    openGraph: {
      title: `${product.name} | ÆTHER Premium Hardware`,
      description: product.description,
      images: [{ url: product.images?.[0]?.url || '' }],
    }
  };
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const product = mockDB.getProductBySlug(slug);

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-24 px-4 space-y-4">
        <h1 className="text-4xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 tracking-wider">PRODUCT NOT FOUND</h1>
        <p className="text-zinc-500 max-w-sm">The transparent hardware item or technical apparel could not be located in our catalog databases.</p>
        <div className="flex space-x-4 pt-4">
          <Link href="/shop" className="px-6 py-3 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" /> BROWSE CATALOG
          </Link>
          <Link href="/" className="px-6 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-semibold tracking-wider flex items-center">
            <Home className="mr-2 h-4 w-4" /> RETURN HOME
          </Link>
        </div>
      </div>
    );
  }

  return <ProductDetailsClient initialProduct={product} />;
}
