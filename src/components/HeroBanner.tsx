import { useEffect, useRef, useState } from 'react';
import { COPY } from '../../lib/copy';

const HERO_VIDEO_URL =
  'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/site-media/fake-friends-banner.mp4';

interface HeroBannerProps {
  onShopNow: () => void;
}

export function HeroBanner({ onShopNow }: HeroBannerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || videoFailed) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.playsInline = true;

    void videoEl.play().catch(() => {
      // Retry via onCanPlay once media metadata loads
    });
  }, [videoFailed]);

  const handleCanPlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = true;
    void videoEl.play().catch(() => {});
  };

  return (
    <section
      aria-label="Fake Friends Campaign Hero"
      className="relative w-full aspect-[4/3] md:aspect-auto md:h-[70vh] md:min-h-[480px] md:max-h-[820px] bg-[#111111] overflow-hidden border-b border-neutral-200"
    >
      {!videoFailed ? (
        <video
          ref={videoRef}
          src={HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={handleCanPlay}
          onError={() => setVideoFailed(true)}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-[#111111]" />
      )}

      {/* Dark overlay */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

      {/* Centered white title + white rectangular SHOP NOW button */}
      <div className="relative z-10 h-full px-4 sm:px-6 flex flex-col items-center justify-center text-center">
        <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-200 mb-2 sm:mb-3">
          {COPY.hero.eyebrow}
        </p>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.03em] leading-[1.02] text-white text-balance">
          {COPY.hero.title}
        </h1>
        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-neutral-200 tracking-[-0.01em]">
          {COPY.hero.subtitle}
        </p>

        <button
          type="button"
          onClick={onShopNow}
          className="mt-5 sm:mt-7 min-h-[44px] px-8 py-3 bg-white text-[#111111] border border-white text-[11px] font-medium uppercase tracking-[0.16em] hover:bg-neutral-100 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {COPY.hero.cta}
        </button>
      </div>
    </section>
  );
}
