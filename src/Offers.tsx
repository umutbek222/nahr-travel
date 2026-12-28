import { useState } from 'react';
import { Gift, X, MessageCircle, CalendarClock } from 'lucide-react';
import data from './content/offers.json';

type Lang = 'ar' | 'en' | 'ru';
type Text3 = { ar: string; en: string; ru: string };

export interface Offer {
  id: string;
  badge: string; // e.g. "-10%" or "🎁"
  until?: string; // YYYY-MM-DD, last day the offer is shown
  title: Text3;
  text: Text3;
  image?: string;
  cta?: Text3; // button text; default "Get this offer"
}

const UI = {
  ru: { kicker: 'Специальные предложения', heading: 'Акции и скидки', until: 'До', cta: 'Получить скидку', more: 'Подробнее', msg: 'Здравствуйте! Хочу воспользоваться акцией:' },
  en: { kicker: 'Special offers', heading: 'Deals & discounts', until: 'Until', cta: 'Get this offer', more: 'Details', msg: 'Hello! I would like to use the offer:' },
  ar: { kicker: 'عروض خاصة', heading: 'العروض والخصومات', until: 'حتى', cta: 'احصل على العرض', more: 'التفاصيل', msg: 'مرحباً! أريد الاستفادة من العرض:' },
} as const;

const MONTHS: Record<Lang, string[]> = {
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};

function fmtDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return lang === 'en' ? `${MONTHS.en[m - 1]} ${d}, ${y}` : `${d} ${MONTHS[lang][m - 1]} ${y}`;
}

function todayIso() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}

// Offers whose last day has passed disappear by themselves.
export function activeOffers(): Offer[] {
  const today = todayIso();
  return ((data as { items: Offer[] }).items ?? []).filter((o) => !o.until || o.until >= today);
}

interface Props {
  lang: Lang;
  onWhatsApp: (message: string) => void;
}

/** Thin gold strip above the header announcing the first active offer. */
export function OffersBar({ lang }: { lang: Lang }) {
  const offers = activeOffers();
  const [closed, setClosed] = useState(false);
  if (!offers.length || closed) return null;
  const o = offers[0];
  const ui = UI[lang];
  return (
    <div className="relative z-50 bg-[#D4AF37] text-[#0B2536]">
      <a
        href="#offers"
        className="max-w-7xl mx-auto flex items-center justify-center gap-2 px-10 py-2 text-xs sm:text-sm font-bold text-center"
      >
        <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>
          <span dir="ltr" className="inline-block rounded bg-[#0B2536] text-[#D4AF37] px-1.5 me-1.5">{o.badge}</span>
          {o.title[lang]}
          {offers.length > 1 && <span className="opacity-70"> · +{offers.length - 1}</span>}
          <span className="underline underline-offset-2 ms-2">{ui.more}</span>
        </span>
      </a>
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="close"
        className="absolute top-1/2 -translate-y-1/2 end-2 p-1.5 rounded hover:bg-black/10"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

/** "Deals & discounts" section; renders nothing when there are no active offers. */
export function OffersSection({ lang, onWhatsApp }: Props) {
  const offers = activeOffers();
  if (!offers.length) return null;
  const ui = UI[lang];
  return (
    <section id="offers" className="py-14 lg:py-20 bg-gradient-to-b from-[#FBF6E6] to-white border-t border-[#D4AF37]/30 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#B8921F] mb-2 inline-flex items-center gap-1.5">
          <Gift className="w-4 h-4" aria-hidden="true" />
          {ui.kicker}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8">{ui.heading}</h2>
        <div className={`grid gap-6 ${offers.length === 1 ? 'max-w-3xl' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {offers.map((o) => (
            <article key={o.id} className="relative rounded-2xl overflow-hidden bg-white border-2 border-[#D4AF37] shadow-lg flex flex-col">
              {o.image && (
                <a href={o.image} target="_blank" rel="noopener noreferrer" className="block bg-slate-100">
                  <img src={o.image} alt={o.title[lang]} className="w-full h-auto" loading="lazy" />
                </a>
              )}
              <span dir="ltr" className="absolute top-3 start-3 rounded-xl bg-[#D4AF37] text-[#0B2536] px-3 py-1.5 text-lg font-extrabold shadow-md">
                {o.badge}
              </span>
              <div className={`p-5 sm:p-6 flex flex-col flex-1 ${o.image ? '' : 'pt-16'}`}>
                {/* A poster already shows everything, so its card has only the button. */}
                {!o.image && (
                  <>
                    <h3 className="text-xl font-bold text-[#123E63]">{o.title[lang]}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-700 whitespace-pre-line flex-1">{o.text[lang]}</p>
                  </>
                )}
                {o.until && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-red-700">
                    <CalendarClock className="w-4 h-4" aria-hidden="true" />
                    {ui.until} {fmtDate(o.until, lang)}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => onWhatsApp(`${ui.msg} ${o.badge} ${o.title[lang]}`)}
                  className="mt-4 first:mt-0 w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5A] text-white text-sm font-bold"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {o.cta?.[lang] || ui.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
