import { Menu, ShoppingBag, User } from 'lucide-react';
import { AnnouncementBar } from './AnnouncementBar';

const LOGO_URL =
  'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/site-media/file_00000000744c82119fe8d06c5b67f9ce.png';

interface HeaderProps {
  cartCount: number;
  onOpenMenu: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onGoHome: () => void;
}

export function Header({
  cartCount,
  onOpenMenu,
  onOpenAccount,
  onOpenCart,
  onGoHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white">
      <AnnouncementBar />

      <div className="h-14 border-b border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 grid grid-cols-3 items-center">
          {/* Left: Hamburger */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open menu"
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center text-[#111111] hover:opacity-60 transition-opacity cursor-pointer focus-visible:outline-1 focus-visible:outline-[#111111]"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>

          {/* Center: Logo */}
          <div className="flex items-center justify-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
              aria-label="Fake Friends home"
              className="inline-flex items-center justify-center py-1 focus-visible:outline-1 focus-visible:outline-[#111111]"
            >
              <img
                src={LOGO_URL}
                alt="Fake Friends"
                referrerPolicy="no-referrer"
                className="h-8 md:h-10 w-auto object-contain block"
              />
            </a>
          </div>

          {/* Right: Account icon + Bag icon with item count badge */}
          <div className="flex items-center justify-end gap-1">
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Customer profile and saved details"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#111111] hover:opacity-60 transition-opacity cursor-pointer focus-visible:outline-1 focus-visible:outline-[#111111]"
            >
              <User className="w-[18px] h-[18px] stroke-[1.5]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open bag, ${cartCount} items`}
              className="relative min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#111111] hover:opacity-60 transition-opacity cursor-pointer focus-visible:outline-1 focus-visible:outline-[#111111]"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" aria-hidden="true" />
              <span
                className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-[#111111] text-white text-[10px] font-medium tabular-nums flex items-center justify-center leading-none"
                aria-hidden="true"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
