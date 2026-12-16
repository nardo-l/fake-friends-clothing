import { useState } from 'react';
import { COPY } from '../../lib/copy';
import { formatPrice } from '../../lib/products';
import type { StoreProduct, StoreVariant } from '../../lib/supabase';

interface ProductCardProps {
  product: StoreProduct;
  onSelectProduct: (slug: string) => void;
  onAddToCart: (
    product: StoreProduct,
    variant: StoreVariant | null,
    quantity?: number
  ) => void;
}

export function ProductCard({
  product,
  onSelectProduct,
  onAddToCart,
}: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [sizePrompt, setSizePrompt] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const primaryImage = product.images[0];
  const hasVariants = product.variants.length > 0;
  const allOutOfStock =
    hasVariants && product.variants.every((variant) => variant.stock <= 0);
  const isLimited =
    Boolean(product.limited) ||
    product.slug === 'limited-edition-camo-tracksuit';
  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId
  );
  const showLowStock =
    selectedVariant &&
    selectedVariant.stock > 0 &&
    selectedVariant.stock <= 3;

  const handleVariantAdd = () => {
    if (allOutOfStock) return;
    const chosenVariant = product.variants.find(
      (v) => v.id === selectedVariantId && v.stock > 0
    );
    if (!chosenVariant) {
      setSizePrompt(true);
      window.setTimeout(() => setSizePrompt(false), 1400);
      return;
    }
    onAddToCart(product, chosenVariant, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  const handleAccessoryAdd = () => {
    onAddToCart(product, null, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group flex flex-col">
      {/* Light grey square tile */}
      <button
        type="button"
        onClick={() => onSelectProduct(product.slug)}
        aria-label={product.name}
        className="relative aspect-square w-full bg-[#F5F5F5] border border-neutral-200 overflow-hidden cursor-pointer focus-visible:outline-1 focus-visible:outline-[#111111]"
      >
        {allOutOfStock ? (
          <span className="absolute top-2.5 left-2.5 z-10 bg-[#111111] text-white px-2 py-1 text-[10px] font-medium uppercase tracking-[0.14em] leading-none">
            {COPY.product.soldOutLabel}
          </span>
        ) : isLimited ? (
          <span className="absolute top-2.5 left-2.5 z-10 bg-[#111111] text-white px-2 py-1 text-[10px] font-medium uppercase tracking-[0.14em] leading-none">
            {COPY.product.limitedLabel}
          </span>
        ) : null}

        {!imgFailed && primaryImage ? (
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center px-4 text-center">
            <span className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              {product.name}
            </span>
          </div>
        )}
      </button>

      {/* Name & Price */}
      <div className="pt-3 flex flex-col flex-1">
        <button
          type="button"
          onClick={() => onSelectProduct(product.slug)}
          className="text-left text-sm sm:text-[15px] font-normal tracking-[-0.01em] text-[#111111] hover:underline underline-offset-4 cursor-pointer truncate"
        >
          {product.name}
        </button>

        <p className="mt-1 text-sm text-neutral-600 tabular-nums">
          {formatPrice(product.price)}
        </p>

        {/* Variants -> SELECT SIZE dropdown + ADD; No variants -> ADD TO BAG */}
        {hasVariants ? (
          <div className="mt-3">
            <div className="grid grid-cols-12 gap-2">
              <select
                aria-label={`Select size for ${product.name}`}
                value={selectedVariantId}
                disabled={allOutOfStock}
                onChange={(e) => {
                  setSelectedVariantId(e.target.value);
                  setSizePrompt(false);
                }}
                className={`col-span-7 min-h-[42px] px-2.5 bg-white border text-[11px] uppercase tracking-[0.1em] text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer disabled:bg-neutral-100 disabled:text-neutral-400 disabled:cursor-not-allowed ${
                  sizePrompt ? 'border-[#111111]' : 'border-neutral-300'
                }`}
              >
                <option value="">
                  {allOutOfStock
                    ? COPY.product.soldOutLabel
                    : sizePrompt
                    ? COPY.product.selectSizePrompt
                    : COPY.product.selectSizeLabel}
                </option>
                {product.variants.map((variant) => {
                  const soldOut = variant.stock <= 0;
                  return (
                    <option
                      key={variant.id}
                      value={variant.id}
                      disabled={soldOut}
                    >
                      {soldOut
                        ? COPY.product.soldOutOption(variant.size)
                        : variant.size}
                    </option>
                  );
                })}
              </select>

              <button
                type="button"
                disabled={allOutOfStock}
                onClick={handleVariantAdd}
                className="col-span-5 min-h-[42px] px-2 bg-[#111111] text-white text-[11px] font-medium uppercase tracking-[0.14em] hover:bg-neutral-800 transition-colors cursor-pointer disabled:bg-neutral-200 disabled:text-neutral-500 disabled:cursor-not-allowed"
              >
                {allOutOfStock
                  ? COPY.product.soldOutLabel
                  : justAdded
                  ? COPY.product.addedButton
                  : COPY.product.addButton}
              </button>
            </div>

            {showLowStock && (
              <p className="mt-1.5 text-[11px] text-[#111111]">
                {COPY.product.onlyLeft(selectedVariant.stock)}
              </p>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={handleAccessoryAdd}
            className="mt-3 w-full min-h-[42px] px-3 bg-[#111111] text-white text-[11px] font-medium uppercase tracking-[0.14em] hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {justAdded
              ? COPY.product.addedToBagButton
              : COPY.product.addToBagButton}
          </button>
        )}
      </div>
    </article>
  );
}
