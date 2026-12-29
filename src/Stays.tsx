import { useEffect, useState } from 'react';
import { BedDouble, Play, X, ChevronLeft, ChevronRight, MapPin, Images } from 'lucide-react';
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
  ru: { kicker: 'Где вы будете жить', heading: 'Отели и коттеджи', sub: 'Фото и видео отелей и коттеджей, в которых мы размещаем наших гостей.', view: 'Посмотреть', photos: 'фото' },
  en: { kicker: 'Where you will stay', heading: 'Hotels & cottages', sub: 'Photos and videos of the hotels and cottages where our guests stay.', view: 'View', photos: 'photos' },
  ar: { kicker: 'أين ستقيمون', heading: 'الفنادق والأكواخ', sub: 'صور وفيديوهات للفنادق والأكواخ التي نستضيف فيها ضيوفنا.', view: 'شاهد الصور', photos: 'صور' },
} as const;

export default function Stays({ lang }: { lang: Lang }) {
  const items = ((data as { items: StayMedia[] }).items ?? []).filter((x) => x.src);
  const [open, setOpen] = useState<number | null>(null);
  // group photos of the same hotel / cottage into one card
  const groups: { key: string; first: number; count: number }[] = [];
  items.forEach((m, i) => {
    const key = m.title?.en || m.src;
    const g = groups.find((x) => x.key === key);
    if (g) g.count += 1;
    else groups.push({ key, first: i, count: 1 });
  });
  const groupOf = (i: number) => {
    const key = items[i].title?.en || items[i].src;
    return groups.find((g) => g.key === key)!;
  };
  // move inside the photos of the same hotel only
  const step = (i: number | null, d: number) => {
    if (i === null) return i;
    const g = groupOf(i);
    const idx = items.map((_, k) => k).filter((k) => (items[k].title?.en || items[k].src) === g.key);
    const p = idx.indexOf(i);
    return idx[(p + d + idx.length) % idx.length];
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => step(i, 1));
      if (e.key === 'ArrowLeft') setOpen((i) => step(i, -1));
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g) => {
            const m = items[g.first];
            return (
              <div key={g.key} className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm">
                <button type="button" onClick={() => setOpen(g.first)} className="relative block w-full aspect-[16/10] bg-slate-200">
                  {m.type === 'video' ? (
                    m.poster ? (
                      <img src={m.poster} alt="" className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <video src={`${m.src}#t=0.5`} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                    )
                  ) : (
                    <img src={m.src} alt={m.title?.[lang] ?? ''} className="w-full h-full object-cover" loading="lazy" />
                  )}
                  <span className="absolute top-3 end-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white">
                    <Images className="w-3.5 h-3.5" aria-hidden="true" />
                    {g.count} {ui.photos}
                  </span>
                </button>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    {m.title && <p className="font-bold text-slate-900 leading-tight">{m.title[lang]}</p>}
                    {m.place && (
                      <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {m.place[lang]}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(g.first)}
                    className="shrink-0 inline-flex items-center gap-1.5 py-2 px-4 rounded-lg bg-[#123E63] hover:bg-[#0B2536] text-white text-sm font-bold"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                    {ui.view}
                  </button>
                </div>
              </div>
            );
          })}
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
          {open !== null && groupOf(open).count > 1 && (
            <>
              <button
                type="button"
                aria-label="previous"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/15 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((i) => step(i, -1));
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
                  setOpen((i) => step(i, 1));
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
