export function AnnouncementBar() {
  const items = [
    'SHIP IN 1–3 BUSINESS DAYS',
    'KEEP GOING.',
    'SUPPORT@FAKEFRIENDS.CO.ZW',
    'HARARE & JOHANNESBURG',
  ];

  const strip = items.map((text, idx) => (
    <span key={idx} className="inline-flex items-center">
      <span>{text}</span>
      <span aria-hidden="true" className="mx-4 text-[10px]">
        ✦
      </span>
    </span>
  ));

  return (
    <div
      aria-label="Store announcements"
      className="h-8 bg-[#111111] text-white overflow-hidden flex items-center border-b border-neutral-800"
    >
      <div className="animate-marquee text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] whitespace-nowrap">
        <div className="flex items-center">{strip}</div>
        <div className="flex items-center" aria-hidden="true">
          {strip}
        </div>
        <div className="flex items-center" aria-hidden="true">
          {strip}
        </div>
        <div className="flex items-center" aria-hidden="true">
          {strip}
        </div>
      </div>
    </div>
  );
}
