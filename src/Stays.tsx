import { useEffect, useState } from 'react';
import { BedDouble, Play, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import data from './content/stays.json';

type Lang = 'ar' | 'en' | 'ru';
type Text3 = { ar: string; en: string; ru: string };

export interface StayMedia {
  type: 'image' | 'video';
  src: string;
  poster?: string; // preview picture for a video
  title?: Text3; // hotel / cottage name
  place?: Text3; // where it is
}

const UI = {
  ru: { kicker: 'Где вы будете жить', heading: 'Отели и коттеджи', sub: 'Фото и видео отелей и коттеджей, в которых мы размещаем наших гостей.' },
  en: { kicker: 'Where you will stay', heading: 'Hotels & cottages', sub: 'Photos and videos of the hotels and cottages where our guests stay.' },
  ar: { kicker: 'أين ستقيمون', heading: 'الفنادق والأكواخ', sub: 'صور وفيديوهات للفنادق والأكواخ التي نستضيف فيها ضيوفنا.' },
} as const;

export default function Stays({ lang }: { lang: Lang }) {
  const items = ((data as { items: StayMedia[] }).items ?? []).filter((x) => x.src);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, items.length]);

  if (!items.length) return null;
  const ui = UI[lang];
  const cur = open !== null ? items[open] : null;

  return (
    <section id="stays" className="py-16 lg:py-20 bg-white border-t border-slate-200/70 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#123E63] mb-2 inline-flex items-center gap-1.5">
          <BedDouble className="w-4 h-4" aria-hidden="true" />
          {ui.kicker}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">{ui.heading}</h2>
        <p className="text-base text-slate-600 mb-8 max-w-2xl">{ui.sub}</p>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {items.map((m, i) => (
            <button
              key={m.src}
              type="button"
              onClick={() => setOpen(i)}
              className="group relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 text-start"
            >
              {m.type === 'video' ? (
                m.poster ? (
                  <img src={m.poster} alt="" className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <video src={`${m.src}#t=0.5`} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                )
              ) : (
                <img src={m.src} alt={m.title?.[lang] ?? ''} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              )}
              {m.type === 'video' && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-black/45 backdrop-blur-sm flex items-center justify-center">
                    <Play className="w-7 h-7 text-white fill-white ms-1" aria-hidden="true" />
                  </span>
                </span>
              )}
              {(m.title || m.place) && (
                <span className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent text-white">
                  {m.title && <span className="block text-sm font-bold leading-tight">{m.title[lang]}</span>}
                  {m.place && (
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-white/85">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {m.place[lang]}
                    </span>
                  )}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {cur && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-3"
          onClick={() => setOpen(null)}
        >
          <button type="button" aria-label="close" className="absolute top-4 end-4 p-2 rounded-full bg-white/15 text-white" onClick={() => setOpen(null)}>
            <X className="w-6 h-6" />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="previous"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/15 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
                }}
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                type="button"
                aria-label="next"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/15 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((i) => (i === null ? i : (i + 1) % items.length));
                }}
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}
          <div className="max-w-5xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {cur.type === 'video' ? (
              <video key={cur.src} src={cur.src} poster={cur.poster} controls autoPlay playsInline className="max-h-[80vh] max-w-full rounded-lg" />
            ) : (
              <img key={cur.src} src={cur.src} alt={cur.title?.[lang] ?? ''} className="max-h-[80vh] max-w-full rounded-lg object-contain" />
            )}
            {(cur.title || cur.place) && (
              <p className="mt-3 text-center text-white text-sm">
                {cur.title && <b>{cur.title[lang]}</b>}
                {cur.place && <span className="text-white/75"> · {cur.place[lang]}</span>}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
