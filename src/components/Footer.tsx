import { useState } from 'react';
import { COMMUNITY_URL, COPY } from '../../lib/copy';
import { subscribeNewsletter } from '../../lib/supabase';
import { AppPage } from '../types/store';

interface FooterProps {
  clientId: string | null;
  onNavigate: (page: AppPage) => void;
}

export function Footer({ clientId, onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [joined, setJoined] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const result = await subscribeNewsletter(clientId, trimmed);
      if (result.ok) {
        setJoined(true);
        setEmail('');
      } else {
        setErrorMsg(result.errorMessage || 'Unable to subscribe right now.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#111111] text-white border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Wordmark + Tagline */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'home' })}
              className="text-base font-medium uppercase tracking-[0.22em] text-white cursor-pointer"
            >
              {COPY.brand.name}
            </button>
            <p className="mt-3 text-sm text-neutral-400">
              {COPY.footer.tagline}
            </p>
          </div>

          {/* EXPLORE */}
          <div className="md:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-4">
              {COPY.footer.exploreHeading}
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'shop', category: 'All' })}
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  {COPY.footer.exploreLinks.shopAll}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'shop', category: 'All' })}
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  {COPY.footer.exploreLinks.bestSellers}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'about' })}
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  {COPY.footer.exploreLinks.aboutUs}
                </button>
              </li>
              <li>
                <a
                  href={COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  {COPY.footer.exploreLinks.joinCommunity}
                </a>
              </li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div className="md:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-4">
              {COPY.footer.supportHeading}
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-200">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'support', section: 'whatsapp' })
                  }
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  {COPY.footer.supportLinks.orderWhatsapp}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'support', section: 'returns' })
                  }
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  {COPY.footer.supportLinks.returns}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'support', section: 'contact' })
                  }
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  {COPY.footer.supportLinks.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* UPDATES */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-4">
              {COPY.footer.updatesHeading}
            </p>
            <p className="text-sm text-neutral-300 mb-4">
              {COPY.footer.updatesHelper}
            </p>

            {joined ? (
              <p className="text-xs text-white py-2.5 border-b border-neutral-600">
                {COPY.footer.joinedMessage}
              </p>
            ) : (
              <div>
                <form
                  onSubmit={handleJoin}
                  className="flex items-center border-b border-neutral-500 focus-within:border-white transition-colors"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    {COPY.footer.emailPlaceholder}
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg(null);
                    }}
                    placeholder={COPY.footer.emailPlaceholder}
                    className="w-full min-h-[42px] bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[42px] pl-4 text-[11px] uppercase tracking-[0.16em] text-white hover:opacity-70 cursor-pointer shrink-0 disabled:opacity-50"
                  >
                    {isSubmitting ? '...' : COPY.footer.joinButton}
                  </button>
                </form>
                {errorMsg && (
                  <p className="mt-2 text-xs text-neutral-400">{errorMsg}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-14 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.14em] text-neutral-400">
          <p>{COPY.footer.copyright}</p>
          <p>{COPY.footer.locationsBottom}</p>
        </div>
      </div>
    </footer>
  );
}
