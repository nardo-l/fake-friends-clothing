import { useEffect } from 'react';
import { X } from 'lucide-react';
import { COPY } from '../../lib/copy';
import { AppPage } from '../types/store';

interface NavigationDrawerProps {
  isOpen: boolean;
  categories: string[];
  onClose: () => void;
  onNavigate: (page: AppPage) => void;
}

export function NavigationDrawer({
  isOpen,
  categories,
  onClose,
  onNavigate,
}: NavigationDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const go = (page: AppPage) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      onClick={onClose}
    >
      <nav
        className="w-full max-w-xs h-full bg-white border-r border-neutral-200 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="h-14 px-5 border-b border-neutral-200 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.16em] text-neutral-500">
              Menu
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#111111] hover:opacity-60 cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 py-6 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
                {COPY.footer.exploreHeading}
              </p>
              <ul className="space-y-1">
                <li>
                  <button
                    type="button"
                    onClick={() => go({ view: 'home' })}
                    className="w-full text-left py-2 text-lg font-normal tracking-[-0.02em] text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go({ view: 'shop', category: 'All' })}
                    className="w-full text-left py-2 text-lg font-normal tracking-[-0.02em] text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {COPY.footer.exploreLinks.shopAll}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go({ view: 'community' })}
                    className="w-full text-left py-2 text-lg font-normal tracking-[-0.02em] text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                  >
                    The Community
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go({ view: 'about' })}
                    className="w-full text-left py-2 text-lg font-normal tracking-[-0.02em] text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {COPY.footer.exploreLinks.aboutUs}
                  </button>
                </li>
              </ul>
            </div>

            {categories.length > 0 && (
              <div className="pt-5 border-t border-neutral-200">
                <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
                  Categories
                </p>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => go({ view: 'shop', category: cat })}
                        className="text-sm text-[#111111] hover:underline underline-offset-4 py-1 cursor-pointer"
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-5 border-t border-neutral-200">
              <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
                {COPY.footer.supportHeading}
              </p>
              <ul className="space-y-2 text-sm text-[#111111]">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      go({ view: 'support', section: 'whatsapp' })
                    }
                    className="hover:underline underline-offset-4 py-0.5 cursor-pointer"
                  >
                    {COPY.footer.supportLinks.orderWhatsapp}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go({ view: 'support', section: 'returns' })}
                    className="hover:underline underline-offset-4 py-0.5 cursor-pointer"
                  >
                    {COPY.footer.supportLinks.returns}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go({ view: 'support', section: 'contact' })}
                    className="hover:underline underline-offset-4 py-0.5 cursor-pointer"
                  >
                    {COPY.footer.supportLinks.contact}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-neutral-200 text-[11px] uppercase tracking-[0.14em] text-neutral-500">
          {COPY.brand.locationsLine}
        </div>
      </nav>
    </div>
  );
}
