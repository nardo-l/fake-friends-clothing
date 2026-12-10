import { useMemo, useState } from 'react';
import type { StoreProduct, StoreVariant } from '../../lib/supabase';
import { AppPage, SortOption } from '../types/store';
import { ProductCard } from './ProductCard';

interface ShopAllPageProps {
  products: StoreProduct[];
  initialCategory?: string;
  isLoading: boolean;
  onNavigate: (page: AppPage) => void;
  onAddToCart: (
    product: StoreProduct,
    variant: StoreVariant | null,
    quantity?: number
  ) => void;
}

export function ShopAllPage({
  products,
  initialCategory = 'All',
  isLoading,
  onNavigate,
  onAddToCart,
}: ShopAllPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(products.map((p) => p.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, [products]);

  const activeCategory =
    initialCategory === 'All' || categories.includes(initialCategory)
      ? initialCategory
      : 'All';

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [products, activeCategory]);

  const sortedProducts = useMemo(() => {
    const copy = [...filteredProducts];
    switch (sortBy) {
      case 'price-asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return copy.sort((a, b) => b.price - a.price);
      case 'newest':
        return copy.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      case 'featured':
      default:
        return copy.sort((a, b) => {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        });
    }
  }, [filteredProducts, sortBy]);

  const pageTitle = activeCategory === 'All' ? 'Shop all' : activeCategory;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Big Heading & Short Grey Description */}
      <div className="max-w-xl">
        <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
          {pageTitle}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-neutral-500 leading-relaxed">
          Heavyweight fleece tracksuits, boxy hoodies, duck canvas outerwear, raw
          selvedge denim, and headwear cut in small batches.
        </p>
      </div>

      {/* Category Filter Links */}
      {categories.length > 1 && (
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onNavigate({ view: 'shop', category })}
                className={`min-h-[38px] px-3.5 py-1.5 border text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#111111] border-neutral-300 hover:border-[#111111]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Divider */}
      <div className="mt-4 border-t border-neutral-200" />

      {/* Count Left + SORT BY Dropdown Right */}
      <div className="py-4 flex items-center justify-between gap-4 border-b border-neutral-200">
        <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-600 tabular-nums">
          {sortedProducts.length}{' '}
          {sortedProducts.length === 1 ? 'PIECE' : 'PIECES'}
        </span>

        <div className="flex items-center gap-2">
          <label
            htmlFor="shop-sort-by"
            className="text-[11px] uppercase tracking-[0.14em] text-neutral-500"
          >
            SORT BY
          </label>
          <select
            id="shop-sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="min-h-[38px] px-2.5 bg-white border border-neutral-300 text-[11px] uppercase tracking-[0.12em] text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer"
          >
            <option value="featured">FEATURED</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
            <option value="newest">NEWEST</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {isLoading ? (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="animate-pulse">
              <div className="aspect-square bg-neutral-100 border border-neutral-200" />
              <div className="mt-3 h-4 w-2/3 bg-neutral-200" />
              <div className="mt-2 h-3.5 w-1/4 bg-neutral-100" />
              <div className="mt-3 h-[42px] w-full bg-neutral-100" />
            </div>
          ))}
        </div>
      ) : sortedProducts.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-lg font-normal text-[#111111]">
            No pieces available right now.
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            New seasonal capsules drop soon. Follow us for restock updates.
          </p>
          {activeCategory !== 'All' && (
            <button
              type="button"
              onClick={() => onNavigate({ view: 'shop', category: 'All' })}
              className="mt-5 min-h-[44px] px-6 bg-[#111111] text-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
            >
              VIEW ALL PIECES
            </button>
          )}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={(slug) => onNavigate({ view: 'product', slug })}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
