import { COPY } from '../../lib/copy';
import { AppPage } from '../types/store';

const COMMUNITY_BANNER_URL =
  'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/product-images/community_banner_crop.jpg';
const COMMUNITY_LOOKBOOK_URL =
  '/src/assets/images/hero_fake_friends_1796894720035.jpg';

interface EditorialPageProps {
  page: Extract<AppPage, { view: 'community' | 'about' | 'support' }>;
  onNavigate: (page: AppPage) => void;
}

export function EditorialPages({ page, onNavigate }: EditorialPageProps) {
  if (page.view === 'community') {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          {COPY.editorial.community.eyebrow}
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
          {COPY.editorial.community.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
          {COPY.editorial.community.body}
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-neutral-200 bg-[#F5F5F5] aspect-video overflow-hidden">
            <img
              src={COMMUNITY_BANNER_URL}
              alt={COPY.editorial.community.bannerAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="border border-neutral-200 bg-[#F5F5F5] aspect-video overflow-hidden">
            <img
              src={COMMUNITY_LOOKBOOK_URL}
              alt={COPY.editorial.community.lookbookAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-neutral-600">
            {COPY.editorial.community.footerPrompt}
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'shop', category: 'All' })}
            className="min-h-[44px] px-7 bg-[#111111] text-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
          >
            {COPY.editorial.community.cta}
          </button>
        </div>
      </div>
    );
  }

  if (page.view === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          {COPY.editorial.about.eyebrow}
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
          {COPY.editorial.about.title}
        </h1>

        <div className="mt-8 pt-8 border-t border-neutral-200 space-y-6 text-base text-neutral-700 leading-relaxed">
          <p>{COPY.editorial.about.p1}</p>
          <p>{COPY.editorial.about.p2}</p>
        </div>

        <div className="mt-10 pt-8 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="border border-neutral-200 p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              {COPY.editorial.about.originLabel}
            </p>
            <p className="mt-2 text-lg text-[#111111]">
              {COPY.editorial.about.originValue}
            </p>
          </div>
          <div className="border border-neutral-200 p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              {COPY.editorial.about.hubLabel}
            </p>
            <p className="mt-2 text-lg text-[#111111]">
              {COPY.editorial.about.hubValue}
            </p>
          </div>
          <div className="border border-neutral-200 p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              {COPY.editorial.about.dispatchLabel}
            </p>
            <p className="mt-2 text-lg text-[#111111]">
              {COPY.editorial.about.dispatchValue}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
        {COPY.editorial.support.eyebrow}
      </p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
        {COPY.editorial.support.title}
      </h1>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-neutral-200">
        {/* Order on WhatsApp */}
        <div className="border border-neutral-200 p-6 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]">
              {COPY.editorial.support.whatsappTitle}
            </p>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              {COPY.editorial.support.whatsappBody}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'shop', category: 'All' })}
            className="mt-6 w-full min-h-[42px] bg-[#111111] text-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
          >
            {COPY.editorial.support.whatsappCta}
          </button>
        </div>

        {/* Returns & Contact */}
        <div className="border border-neutral-200 p-6 space-y-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]">
              {COPY.editorial.support.returnsTitle}
            </p>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              {COPY.editorial.support.returnsBody}
            </p>
          </div>

          <div className="pt-5 border-t border-neutral-200">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]">
              {COPY.editorial.support.contactTitle}
            </p>
            <p className="mt-2 text-sm text-neutral-700">
              Email: {COPY.brand.supportEmail}
            </p>
            <p className="mt-1 text-sm text-neutral-700">
              {COPY.editorial.support.contactHours}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
