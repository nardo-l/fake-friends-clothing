import { useState } from 'react';
import { COMMUNITY_URL, COPY } from '../../lib/copy';
import type { StoreProduct, StoreVariant } from '../../lib/supabase';
import { AppPage } from '../types/store';
import { HeroBanner } from './HeroBanner';
import { ProductCard } from './ProductCard';

const COMMUNITY_BANNER_URL =
  'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/product-images/community_banner_crop.jpg';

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
  const shopAllPreview = products;

  return (
    <div>
      {/* 1. Full-width video hero */}
      <HeroBanner onShopNow={() => onNavigate({ view: 'shop', category: 'All' })} />

      {/* 2. Featured section: "Selling fast" + underlined VIEW ALL + 2-column grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-neutral-200">
          <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#111111]">
            {COPY.home.featuredHeading}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'shop', category: 'All' })}
            className="text-[11px] uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {COPY.home.viewAll}
          </button>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : featuredProducts.length === 0 ? (
          <div className="py-12 border-b border-neutral-200 text-center">
            <p className="text-sm text-neutral-500">{COPY.home.noFeatured}</p>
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
        className="relative w-full aspect-[720/440] md:aspect-auto md:h-[42vw] md:min-h-[360px] md:max-h-[520px] bg-[#111111] overflow-hidden border-y border-neutral-200"
      >
        {!communityImgFailed ? (
          <img
            src={COMMUNITY_BANNER_URL}
            alt={COPY.home.communityImageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setCommunityImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 bg-[#111111]" />
        )}

        <div aria-hidden="true" className="absolute inset-0 bg-black/25" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />

        <div className="relative z-10 max-w-6xl mx-auto h-full p-4 sm:p-6 flex flex-col items-start justify-end">
          <p className="text-[12px] uppercase tracking-[0.16em] text-neutral-200 mb-1.5">
            {COPY.home.communityEyebrow}
          </p>
          <h2 className="text-[clamp(22px,6vw,40px)] font-normal tracking-[-0.03em] leading-[1.05] text-white max-w-lg">
            {COPY.home.communityHeading}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-white/90 leading-snug">
            {COPY.home.communitySubtitle}
          </p>
          <a
            href={COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 sm:mt-4 inline-flex items-center justify-center h-[44px] px-5 bg-white text-[#111111] border border-white text-[11px] font-medium uppercase tracking-[0.16em] hover:bg-black hover:text-white transition-colors whitespace-nowrap"
          >
            {COPY.home.communityCta}
          </a>
        </div>
      </section>

      {/* 4. "SHOP ALL" section: same 2-column grid + VIEW ALL */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-neutral-200">
          <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#111111]">
            {COPY.home.shopAllHeading}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'shop', category: 'All' })}
            className="text-[11px] uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {COPY.home.viewAll}
          </button>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : shopAllPreview.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-neutral-500">{COPY.home.noProducts}</p>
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
