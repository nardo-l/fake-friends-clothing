import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { formatPrice } from '../../lib/products';
import {
  fetchStoreProductBySlug,
  StoreProduct,
  StoreVariant,
} from '../../lib/supabase';
import { AppPage } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductPageProps {
  slug: string;
  clientId: string | null;
  allProducts: StoreProduct[];
  isCatalogLoading: boolean;
  onNavigate: (page: AppPage) => void;
  onAddToCart: (
    product: StoreProduct,
    variant: StoreVariant | null,
    quantity?: number
  ) => void;
}

type AccordionKey = 'size' | 'shipping' | 'help';

export function ProductPage({
  slug,
  clientId,
  allProducts,
  isCatalogLoading,
  onNavigate,
  onAddToCart,
}: ProductPageProps) {
  const cachedProduct = allProducts.find((p) => p.slug === slug) || null;
  const [fetchedProduct, setFetchedProduct] = useState<StoreProduct | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  const product = cachedProduct || fetchedProduct;

  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<AccordionKey | null>('size');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    let active = true;
    if (cachedProduct || !clientId || !slug) {
      setFetchedProduct(null);
      setIsLoadingDetail(false);
      return;
    }

    setIsLoadingDetail(true);
    fetchStoreProductBySlug(clientId, slug)
      .then((item) => {
        if (active) setFetchedProduct(item);
      })
      .finally(() => {
        if (active) setIsLoadingDetail(false);
      });

    return () => {
      active = false;
    };
  }, [cachedProduct, clientId, slug]);

  useEffect(() => {
    if (!product) return;
    setSlideIndex(0);
    setQuantity(1);
    setAddedFeedback(false);
    const firstInStock = product.variants.find((v) => v.stock > 0);
    setSelectedVariantId(
      firstInStock?.id || product.variants[0]?.id || ''
    );
  }, [product]);

  if ((isCatalogLoading && !product) || isLoadingDetail) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 animate-pulse">
          <div className="lg:col-span-7 aspect-square bg-neutral-100 border border-neutral-200" />
          <div className="lg:col-span-5 space-y-4">
            <div className="h-3 w-24 bg-neutral-200" />
            <div className="h-10 w-3/4 bg-neutral-200" />
            <div className="h-6 w-24 bg-neutral-100" />
            <div className="h-24 w-full bg-neutral-100" />
            <div className="h-12 w-full bg-neutral-200" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="text-3xl font-normal tracking-[-0.03em] text-[#111111]">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          This piece may have sold out or been removed from the current drop.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'shop', category: 'All' })}
          className="mt-6 min-h-[44px] px-7 bg-[#111111] text-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
        >
          RETURN TO SHOP
        </button>
      </div>
    );
  }

  const images = product.images.length > 0 ? product.images : [];
  const totalSlides = images.length;
  const hasVariants = product.variants.length > 0;
  const allVariantsSoldOut =
    hasVariants && product.variants.every((v) => v.stock <= 0);
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || null;

  const prevSlide = () => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const nextSlide = () => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  };

  const handleAdd = () => {
    if (allVariantsSoldOut) return;
    if (hasVariants && (!selectedVariant || selectedVariant.stock <= 0)) return;
    onAddToCart(product, hasVariants ? selectedVariant : null, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  const toggleAccordion = (key: AccordionKey) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const moreToExplore = allProducts.filter((p) => p.id !== product.id);
  const lineTotal = formatPrice(product.price * quantity);
  const isAddDisabled =
    allVariantsSoldOut ||
    (hasVariants && (!selectedVariant || selectedVariant.stock <= 0));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-neutral-500">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'shop', category: 'All' })}
          className="hover:text-[#111111] underline underline-offset-4 cursor-pointer"
        >
          Shop all
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'shop', category: product.category })}
          className="hover:text-[#111111] underline underline-offset-4 cursor-pointer"
        >
          {product.category}
        </button>
      </div>

      {/* Main 2-column PDP Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Large Image Carousel */}
        <div className="lg:col-span-7">
          <div className="relative aspect-square w-full bg-[#F5F5F5] border border-neutral-200 overflow-hidden">
            {images[slideIndex] ? (
              <img
                src={images[slideIndex]}
                alt={`${product.name} view ${slideIndex + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.14em] text-neutral-500">
                {product.name}
              </div>
            )}

            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] bg-white/90 border border-neutral-300 text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] bg-white/90 border border-neutral-300 text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail / Slide Strip */}
          {totalSlides > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Select image ${idx + 1}`}
                  className={`aspect-square bg-[#F5F5F5] border overflow-hidden cursor-pointer ${
                    slideIndex === idx
                      ? 'border-[#111111]'
                      : 'border-neutral-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info, Variants, Stepper, Add to Bag, Accordions */}
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-normal tracking-[-0.03em] leading-[1.08] text-[#111111]">
            {product.name}
          </h1>
          <p className="mt-3 text-xl font-normal tabular-nums text-[#111111]">
            {formatPrice(product.price)}
          </p>

          {product.description && (
            <p className="mt-5 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>
          )}

          {/* Variant Size Buttons */}
          {hasVariants && (
            <div className="mt-7 pt-6 border-t border-neutral-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#111111]">
                  SELECT SIZE
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                  {allVariantsSoldOut
                    ? 'SOLD OUT'
                    : selectedVariant
                    ? `SIZE ${selectedVariant.size}`
                    : ''}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {product.variants.map((variant) => {
                  const isSelected = selectedVariantId === variant.id;
                  const soldOut = variant.stock <= 0;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={soldOut}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`min-h-[44px] px-2 border text-xs uppercase tracking-[0.12em] transition-colors ${
                        soldOut
                          ? 'bg-neutral-100 text-neutral-400 border-neutral-200 line-through cursor-not-allowed'
                          : isSelected
                          ? 'bg-[#111111] text-white border-[#111111] cursor-pointer'
                          : 'bg-white text-[#111111] border-neutral-300 hover:border-[#111111] cursor-pointer'
                      }`}
                    >
                      {variant.size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* QUANTITY Stepper */}
          <div className="mt-6">
            <span className="block text-[11px] uppercase tracking-[0.14em] text-[#111111] mb-2.5">
              QUANTITY
            </span>
            <div className="inline-flex items-center border border-neutral-300">
              <button
                type="button"
                disabled={allVariantsSoldOut}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#111111] hover:bg-neutral-100 cursor-pointer disabled:text-neutral-400 disabled:cursor-not-allowed"
              >
                <Minus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
              </button>
              <span className="w-12 text-center text-sm tabular-nums text-[#111111]">
                {quantity}
              </span>
              <button
                type="button"
                disabled={allVariantsSoldOut}
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#111111] hover:bg-neutral-100 cursor-pointer disabled:text-neutral-400 disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Full-width black ADD TO BAG — $price or SOLD OUT */}
          <button
            type="button"
            disabled={isAddDisabled}
            onClick={handleAdd}
            className="mt-6 w-full min-h-[48px] px-6 bg-[#111111] text-white text-[11px] font-medium uppercase tracking-[0.16em] hover:bg-neutral-800 transition-colors cursor-pointer disabled:bg-neutral-200 disabled:text-neutral-500 disabled:cursor-not-allowed"
          >
            {allVariantsSoldOut
              ? 'SOLD OUT'
              : addedFeedback
              ? 'ADDED TO BAG'
              : `ADD TO BAG — ${lineTotal}`}
          </button>

          {/* Small grey dispatch note */}
          <p className="mt-3 text-xs text-neutral-500">
            Ships in 1–3 business days from Harare &amp; Johannesburg. Checkout finalized via WhatsApp.
          </p>

          {/* Accordions */}
          <div className="mt-8 border-t border-neutral-200 divide-y divide-neutral-200 border-b">
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('size')}
                aria-expanded={openAccordion === 'size'}
                className="w-full min-h-[48px] py-3.5 flex items-center justify-between text-left text-[11px] uppercase tracking-[0.14em] text-[#111111] cursor-pointer"
              >
                <span>SIZE &amp; FIT</span>
                {openAccordion === 'size' ? (
                  <Minus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                )}
              </button>
              {openAccordion === 'size' && (
                <div className="pb-4 text-sm text-neutral-600 leading-relaxed">
                  Relaxed streetwear proportion. Take your standard size for an
                  oversized silhouette or size down for a closer fit.
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('shipping')}
                aria-expanded={openAccordion === 'shipping'}
                className="w-full min-h-[48px] py-3.5 flex items-center justify-between text-left text-[11px] uppercase tracking-[0.14em] text-[#111111] cursor-pointer"
              >
                <span>SHIPPING &amp; RETURNS</span>
                {openAccordion === 'shipping' ? (
                  <Minus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                )}
              </button>
              {openAccordion === 'shipping' && (
                <div className="pb-4 text-sm text-neutral-600 leading-relaxed">
                  Orders dispatch within 1–3 business days across Harare, Bulawayo,
                  Johannesburg, and Cape Town. Unworn items with tags attached may be
                  exchanged within 14 days of delivery.
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('help')}
                aria-expanded={openAccordion === 'help'}
                className="w-full min-h-[48px] py-3.5 flex items-center justify-between text-left text-[11px] uppercase tracking-[0.14em] text-[#111111] cursor-pointer"
              >
                <span>NEED HELP?</span>
                {openAccordion === 'help' ? (
                  <Minus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                )}
              </button>
              {openAccordion === 'help' && (
                <div className="pb-4 text-sm text-neutral-600 leading-relaxed">
                  Message us directly via WhatsApp checkout or email{' '}
                  <span className="text-[#111111] underline underline-offset-4">
                    support@fakefriends.co.zw
                  </span>{' '}
                  for sizing advice and regional courier updates.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MORE TO EXPLORE Grid */}
      {moreToExplore.length > 0 && (
        <section className="mt-20 pt-12 border-t border-neutral-200">
          <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-neutral-200">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#111111]">
              More to explore
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'shop', category: 'All' })}
              className="text-[11px] uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 hover:opacity-60 cursor-pointer"
            >
              VIEW ALL
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {moreToExplore.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelectProduct={(nextSlug) =>
                  onNavigate({ view: 'product', slug: nextSlug })
                }
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
