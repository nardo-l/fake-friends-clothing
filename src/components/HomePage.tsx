import { useState } from 'react';
import type { StoreProduct, StoreVariant } from '../../lib/supabase';
import { AppPage } from '../types/store';
import { HeroBanner } from './HeroBanner';
import { ProductCard } from './ProductCard';

const COMMUNITY_BANNER_URL =
  '/src/assets/images/community_banner_1796895322793.jpg';

interface HomePageProps {
  products: StoreProduct[];
  isLoading: boolean;
  onNavigate: (page: AppPage) => void;
  onAddToCart: (
    product: StoreProduct,
    variant: StoreVariant | null,
    quantity?: number
  ) => void;
}

function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-8">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="animate-pulse">
          <div className="aspect-square w-full bg-neutral-100 border border-neutral-200" />
          <div className="mt-3 h-4 w-2/3 bg-neutral-200" />
          <div className="mt-2 h-3.5 w-1/4 bg-neutral-100" />
          <div className="mt-3 h-[42px] w-full bg-neutral-100" />
        </div>
      ))}
    </div>
  );
}

export function HomePage({
  products,
  isLoading,
  onNavigate,
  onAddToCart,
}: HomePageProps) {
  const [communityImgFailed, setCommunityImgFailed] = useState(false);

  const featuredProducts = products.filter((p) => p.featured);
  const shopAllPreview = products.slice(0, 4);

  return (
    <div>
      {/* 1. Full-width video hero */}
      <HeroBanner onShopNow={() => onNavigate({ view: 'shop', category: 'All' })} />

      {/* 2. Featured section: big heading + underlined VIEW ALL + 2-column grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-neutral-200">
          <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#111111]">
            Featured
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'shop', category: 'All' })}
            className="text-[11px] uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer whitespace-nowrap"
          >
            VIEW ALL
          </button>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : featuredProducts.length === 0 ? (
          <div className="py-12 border-b border-neutral-200 text-center">
            <p className="text-sm text-neutral-500">
              No featured pieces are currently available.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={(slug) => onNavigate({ view: 'product', slug })}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* 3. Full-width image banner ("THE COMMUNITY") */}
      <section
        aria-label="The Community"
        className="relative w-full h-[58vh] min-h-[420px] max-h-[680px] bg-[#111111] overflow-hidden border-y border-neutral-200"
      >
        {!communityImgFailed ? (
          <img
            src={COMMUNITY_BANNER_URL}
            alt="Fake Friends community in Harare"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setCommunityImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 bg-[#111111]" />
        )}

        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 max-w-6xl mx-auto h-full px-4 sm:px-6 flex flex-col items-start justify-end pb-12 sm:pb-16">
          <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-200 mb-2">
            THE COMMUNITY
          </p>
          <h2 className="text-4xl sm:text-6xl font-normal tracking-[-0.03em] leading-[1.02] text-white max-w-xl">
            Built across Harare and Johannesburg.
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'community' })}
            className="mt-6 min-h-[44px] px-7 py-3 bg-white text-[#111111] border border-white text-[11px] font-medium uppercase tracking-[0.16em] hover:bg-neutral-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            VIEW COMMUNITY
          </button>
        </div>
      </section>

      {/* 4. "SHOP ALL" section: same 2-column grid + VIEW ALL */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-neutral-200">
          <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#111111]">
            Shop all
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'shop', category: 'All' })}
            className="text-[11px] uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer whitespace-nowrap"
          >
            VIEW ALL
          </button>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : shopAllPreview.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-neutral-500">
              No products are currently in stock. Check back soon for the next drop.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-8">
            {shopAllPreview.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={(slug) => onNavigate({ view: 'product', slug })}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
