import { useState } from 'react';
import { AppPage } from '../types/store';

const COMMUNITY_BANNER_URL =
  '/src/assets/images/community_banner_1796895322793.jpg';
const COMMUNITY_LOOKBOOK_URL =
  '/src/assets/images/hero_fake_friends_1796894720035.jpg';

interface EditorialPageProps {
  page: Extract<AppPage, { view: 'community' | 'about' | 'support' }>;
  onNavigate: (page: AppPage) => void;
}

export function EditorialPages({ page, onNavigate }: EditorialPageProps) {
  const [orderRef, setOrderRef] = useState('');
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  if (page.view === 'community') {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          THE COMMUNITY
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
          Harare &amp; Johannesburg
        </h1>
        <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
          Documenting the artists, skaters, photographers, and everyday builders
          shaping Southern African street culture. Keep going.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-neutral-200 bg-[#F5F5F5] aspect-video overflow-hidden">
            <img
              src={COMMUNITY_BANNER_URL}
              alt="Fake Friends community gathering in Harare"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="border border-neutral-200 bg-[#F5F5F5] aspect-video overflow-hidden">
            <img
              src={COMMUNITY_LOOKBOOK_URL}
              alt="Fake Friends architectural lookbook"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-neutral-600">
            Tag @fakefriends on Instagram and TikTok to be featured in Season 01 dispatches.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'shop', category: 'All' })}
            className="min-h-[44px] px-7 bg-[#111111] text-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
          >
            SHOP SEASON 01
          </button>
        </div>
      </div>
    );
  }

  if (page.view === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          ABOUT US
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
          Next coming big thing.
        </h1>

        <div className="mt-8 pt-8 border-t border-neutral-200 space-y-6 text-base text-neutral-700 leading-relaxed">
          <p>
            Fake Friends is an independent Zimbabwean streetwear label operating
            between Harare and Johannesburg. Founded on the principle of
            uncompromised daily uniforms, we focus strictly on proportion,
            weight, and durability.
          </p>
          <p>
            Every capsule is produced in limited runs—ranging from 480gsm brushed
            fleece tracksuits and enzyme-washed hoodies to 14oz duck canvas work
            jackets and raw selvedge denim. No seasonal noise, just pieces built
            to live in.
          </p>
        </div>

        <div className="mt-10 pt-8 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="border border-neutral-200 p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              ORIGINS
            </p>
            <p className="mt-2 text-lg text-[#111111]">Harare, Zimbabwe</p>
          </div>
          <div className="border border-neutral-200 p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              REGIONAL HUB
            </p>
            <p className="mt-2 text-lg text-[#111111]">Johannesburg, SA</p>
          </div>
          <div className="border border-neutral-200 p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              DISPATCH
            </p>
            <p className="mt-2 text-lg text-[#111111]">1–3 Business Days</p>
          </div>
        </div>
      </div>
    );
  }

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderRef.trim()) return;
    setLookupResult(
      `Order reference ${orderRef.trim().toUpperCase()} is handled directly via our Harare & Johannesburg WhatsApp dispatch desk. Send this reference in WhatsApp for live courier updates.`
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
        SUPPORT
      </p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
        Order &amp; customer support
      </h1>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-neutral-200">
        {/* Track an order */}
        <div className="border border-neutral-200 p-6">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]">
            TRACK AN ORDER
          </p>
          <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
            Enter your WhatsApp confirmation code or phone number to check dispatch
            protocol.
          </p>

          <form onSubmit={handleTrack} className="mt-4 space-y-3">
            <input
              type="text"
              value={orderRef}
              onChange={(e) => setOrderRef(e.target.value)}
              placeholder="e.g. FF-1042"
              className="w-full min-h-[42px] px-3 border border-neutral-300 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111]"
            />
            <button
              type="submit"
              className="w-full min-h-[42px] bg-[#111111] text-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
            >
              CHECK STATUS
            </button>
          </form>

          {lookupResult && (
            <p className="mt-4 text-xs text-neutral-700 leading-relaxed border-t border-neutral-200 pt-3">
              {lookupResult}
            </p>
          )}
        </div>

        {/* Returns & Contact */}
        <div className="border border-neutral-200 p-6 space-y-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]">
              RETURNS &amp; EXCHANGES
            </p>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              Unworn garments in original packaging with swing tags attached are
              eligible for size exchange within 14 days of delivery in Zimbabwe or
              South Africa.
            </p>
          </div>

          <div className="pt-5 border-t border-neutral-200">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]">
              DIRECT CONTACT
            </p>
            <p className="mt-2 text-sm text-neutral-700">
              Email: support@fakefriends.co.zw
            </p>
            <p className="mt-1 text-sm text-neutral-700">
              Hours: Mon–Sat, 09:00–17:00 CAT
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
