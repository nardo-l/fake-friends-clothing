import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { COPY } from '../../lib/copy';
import { formatPrice } from '../../lib/products';
import { createStoreOrder, StoreClient } from '../../lib/supabase';
import { CartItem } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  client: StoreClient | null;
  defaultName: string;
  defaultPhone: string;
  defaultAddress: string;
  onClose: () => void;
  onUpdateQuantity: (
    productId: string,
    variantId: string | null,
    delta: number
  ) => void;
  onRemoveItem: (productId: string, variantId: string | null) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  client,
  defaultName,
  defaultPhone,
  defaultAddress,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState(defaultName);
  const [phone, setPhone] = useState(defaultPhone);
  const [address, setAddress] = useState(defaultAddress);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCustomerName(defaultName);
  }, [defaultName]);

  useEffect(() => {
    setPhone(defaultPhone);
  }, [defaultPhone]);

  useEffect(() => {
    setAddress(defaultAddress);
  }, [defaultAddress]);

  useEffect(() => {
    if (!isOpen) return;
    setValidationError(null);
    setSubmittedWhatsappUrl(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const buildWhatsappMessage = (
    nameVal: string,
    phoneVal: string,
    addressVal: string
  ) => {
    const lines = items.map((item) => {
      const sizePart = item.variant ? ` (Size: ${item.variant.size})` : '';
      return `• ${item.quantity}x ${item.product.name}${sizePart} — ${formatPrice(
        item.product.price * item.quantity
      )} USD`;
    });

    const parts = [
      COPY.cart.whatsappGreeting,
      '',
      ...lines,
      '',
      `Total: ${formatPrice(subtotal)} USD`,
      `Name: ${nameVal}`,
      `Phone: ${phoneVal}`,
    ];

    if (addressVal.trim()) {
      parts.push(`Address: ${addressVal.trim()}`);
    }

    return parts.join('\n');
  };

  const whatsappNumber = (
    client?.whatsapp || '263770000000'
  ).replace(/[^0-9]/g, '');

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || isSubmitting) return;

    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();

    if (!cleanName || !cleanPhone) {
      setValidationError(COPY.cart.validationError);
      return;
    }

    setValidationError(null);
    setIsSubmitting(true);

    const message = buildWhatsappMessage(cleanName, cleanPhone, cleanAddress);
    const waBase = whatsappNumber
      ? `https://wa.me/${whatsappNumber}`
      : 'https://wa.me/';
    const waUrl = `${waBase}?text=${encodeURIComponent(message)}`;

    try {
      if (client?.id) {
        await createStoreOrder({
          client_id: client.id,
          customer_name: cleanName,
          phone: cleanPhone,
          address: cleanAddress || undefined,
          total: subtotal,
          items: items.map((item) => ({
            variant_id: item.variant ? item.variant.id : null,
            product_name: item.product.name,
            size: item.variant ? item.variant.size : null,
            qty: item.quantity,
            unit_price: item.product.price,
          })),
        });
      } else {
        console.error('Client record missing; proceeding directly to WhatsApp.');
      }
    } catch (err) {
      console.error('Order insert failed; proceeding directly to WhatsApp:', err);
    } finally {
      setIsSubmitting(false);
      setSubmittedWhatsappUrl(waUrl);

      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCopyMessage = async () => {
    if (items.length === 0) return;
    const message = buildWhatsappMessage(
      customerName.trim() || 'Customer',
      phone.trim() || 'N/A',
      address.trim()
    );
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full sm:max-w-md h-full bg-white border-l border-neutral-200 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="h-14 px-5 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="cart-drawer-title"
              className="text-lg font-normal tracking-[-0.02em] text-[#111111]"
            >
              {COPY.cart.title}
            </h2>
            <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-500 tabular-nums">
              ({totalCount})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#111111] hover:opacity-60 cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-neutral-200">
          {items.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-4">
              <p className="text-sm sm:text-base font-normal text-[#111111] max-w-xs leading-relaxed">
                {COPY.cart.emptyMessage}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[44px] px-7 bg-[#111111] text-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
              >
                {COPY.cart.continueShopping}
              </button>
            </div>
          ) : (
            items.map((item) => {
              const thumb = item.product.images[0];
              const variantId = item.variant ? item.variant.id : null;
              return (
                <div
                  key={`${item.product.id}-${variantId || 'no-variant'}`}
                  className="py-4 first:pt-1 flex gap-4"
                >
                  <div className="w-20 h-20 bg-[#F5F5F5] border border-neutral-200 shrink-0 overflow-hidden">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm text-[#111111] truncate">
                          {item.product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, variantId)}
                          aria-label={`Remove ${item.product.name}`}
                          className="min-h-[32px] min-w-[32px] -mt-1 -mr-1 flex items-center justify-center text-neutral-400 hover:text-[#111111] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                        </button>
                      </div>

                      {item.variant && (
                        <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                          SIZE {item.variant.size}
                        </p>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-neutral-300">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, variantId, -1)
                          }
                          aria-label="Decrease quantity"
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#111111] hover:bg-neutral-100 cursor-pointer"
                        >
                          <Minus className="w-3 h-3 stroke-[1.5]" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-xs tabular-nums text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, variantId, 1)
                          }
                          aria-label="Increase quantity"
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#111111] hover:bg-neutral-100 cursor-pointer"
                        >
                          <Plus className="w-3 h-3 stroke-[1.5]" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm tabular-nums text-[#111111]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* WhatsApp Checkout Footer */}
        {items.length > 0 && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="border-t border-neutral-200 bg-white px-5 py-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="bag-customer-name"
                  className="block text-[10px] uppercase tracking-[0.14em] text-neutral-500 mb-1"
                >
                  {COPY.cart.nameLabel}
                </label>
                <input
                  id="bag-customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder={COPY.cart.namePlaceholder}
                  className="w-full min-h-[40px] px-2.5 bg-white border border-neutral-300 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-customer-phone"
                  className="block text-[10px] uppercase tracking-[0.14em] text-neutral-500 mb-1"
                >
                  {COPY.cart.phoneLabel}
                </label>
                <input
                  id="bag-customer-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder={COPY.cart.phonePlaceholder}
                  className="w-full min-h-[40px] px-2.5 bg-white border border-neutral-300 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="bag-customer-address"
                className="block text-[10px] uppercase tracking-[0.14em] text-neutral-500 mb-1"
              >
                {COPY.cart.addressLabel}
              </label>
              <input
                id="bag-customer-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={COPY.cart.addressPlaceholder}
                className="w-full min-h-[40px] px-2.5 bg-white border border-neutral-300 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111]"
              />
            </div>

            {validationError && (
              <p className="text-xs text-[#111111] border border-neutral-300 bg-neutral-50 px-3 py-2">
                {validationError}
              </p>
            )}

            <div className="pt-1 flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                {COPY.cart.subtotalLabel}
              </span>
              <span className="text-lg tabular-nums text-[#111111]">
                {formatPrice(subtotal)}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[46px] px-5 bg-[#111111] text-white text-[11px] font-medium uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors cursor-pointer disabled:bg-neutral-400"
            >
              <MessageCircle className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              <span>
                {isSubmitting
                  ? COPY.cart.submittingButton
                  : COPY.cart.checkoutButton}
              </span>
            </button>

            <p className="text-xs text-neutral-500 text-center">
              {COPY.cart.checkoutHelper}
            </p>

            {submittedWhatsappUrl && (
              <div className="border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-700 flex items-center justify-between gap-2">
                <span>{COPY.cart.loggedNotice}</span>
                <a
                  href={submittedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] uppercase tracking-[0.12em] text-[#111111] underline underline-offset-4 shrink-0"
                >
                  {COPY.cart.openWhatsapp}
                </a>
              </div>
            )}

            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em]">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="min-h-[36px] inline-flex items-center gap-1.5 text-neutral-600 hover:text-[#111111] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{COPY.cart.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{COPY.cart.copyMessage}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClearCart}
                className="min-h-[36px] text-neutral-500 hover:text-[#111111] cursor-pointer"
              >
                {COPY.cart.clearBag}
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
