import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Globe,
  Home,
  Map as MapIcon,
  MapPin,
  Mountain,
  Users,
  X,
} from 'lucide-react';
import { PLACES, PROGRAM_ROUTES, dayLegs, googleMapsLegUrl, googleMapsRouteUrl } from './routes';

type Lang = 'ar' | 'en' | 'ru';

export interface TourPackage {
  id: string;
  durationBadge: string;
  title: string;
  subtitle: string;
  summary: string;
  itinerary: { day: string; plan: string }[];
  included?: string[];
  stays?: string[];
}

// Фото для карточек туров.
const TOUR_IMAGES: Record<string, string> = {
  'program-winter-8d': 'src/assets/images/winter_karakol.jpg',
  'program-winter-7d': 'src/assets/images/winter_karakol.jpg',
  'program-winter-6d': 'src/assets/images/winter_bishkek.jpg',
  'program-winter-5d': 'src/assets/images/winter_chunkurchak.jpg',
  'program-winter-4d': 'src/assets/images/winter_ala_archa.jpg',
  'program-5d': 'src/assets/images/dest_ala_archa_1796377771116.jpg',
  'program-6d': 'src/assets/images/dest_issyk_kul_1796377771853.jpg',
  'program-7d': 'src/assets/images/dest_karakol_valley_1796377771896.jpg',
  'program-8d': 'src/assets/images/dest_son_kul_1796377771225.jpg',
  'program-9d': 'src/assets/images/dest_suusamyr_valley_1796379136918.jpg',
  'program-10d': 'src/assets/images/dest_sary_chelek_reserve_1796399635063.jpg',
};
const FALLBACK_IMAGE = 'src/assets/images/hero_kyrgyzstan_alpine_1796377770988.jpg';

const isWinter = (id: string) => id.includes('winter');

const UI: Record<
  Lang,
  {
    details: string;
    book: string;
    duration: string;
    days: (n: number) => string;
    group: string;
    groupValue: string;
    type: string;
    typeWinter: string;
    typeRegular: string;
    route: string;
    language: string;
    languageValue: string;
    stay: string;
    stayValue: string;
    home: string;
    tours: string;
    about: string;
    program: string;
    mapCta: string;
    googleCta: string;
    kmTotal: string;
    stops: string;
    km: string;
    staysTitle: string;
    included: string;
    includedList: string[];
    notIncluded: string;
    notIncludedList: string[];
    back: string;
    close: string;
    askTitle: string;
    askText: string;
  }
> = {
  ru: {
    details: 'Подробнее о туре',
    book: 'Забронировать',
    duration: 'Длительность',
    days: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'дня' : 'дней'}`,
    group: 'Группа',
    groupValue: 'Семьи и мини-группы',
    type: 'Тип тура',
    typeWinter: 'Зимний тур',
    typeRegular: 'Индивидуальный тур',
    route: 'Маршрут',
    language: 'Язык гида',
    languageValue: 'Арабский, английский, русский',
    stay: 'Проживание',
    stayValue: 'Отели 4★ или 5★ на выбор',
    home: 'Главная',
    tours: 'Туры',
    about: 'О туре',
    program: 'Маршрут и программа по дням',
    mapCta: 'Открыть маршрут на карте',
    googleCta: 'Открыть в Google Maps',
    kmTotal: 'км в пути',
    stops: 'мест',
    km: 'км',
    staysTitle: 'Где ночуем',
    included: 'Что включено',
    includedList: [
      'Встреча и проводы в аэропорту',
      'Проживание в отеле',
      'Личный транспорт на всю поездку',
      'Топливо и услуги водителя',
      'Экскурсии, указанные в программе',
      'Помощь в организации зимних развлечений',
    ],
    notIncluded: 'Что не включено',
    notIncludedList: ['Международные авиабилеты', 'Туристическая страховка', 'Личные расходы и покупки'],
    back: 'Все туры',
    close: 'Закрыть',
    askTitle: 'Хотите этот тур?',
    askText: 'Оставьте заявку — мы рассчитаем стоимость под ваши даты и состав группы.',
  },
  en: {
    details: 'Tour details',
    book: 'Book now',
    duration: 'Duration',
    days: (n) => `${n} ${n === 1 ? 'day' : 'days'}`,
    group: 'Group',
    groupValue: 'Families & small groups',
    type: 'Tour type',
    typeWinter: 'Winter tour',
    typeRegular: 'Private tour',
    route: 'Route',
    language: 'Guide language',
    languageValue: 'Arabic, English, Russian',
    stay: 'Accommodation',
    stayValue: '4★ or 5★ hotels of your choice',
    home: 'Home',
    tours: 'Tours',
    about: 'About the tour',
    program: 'Route & day-by-day program',
    mapCta: 'Open the route map',
    googleCta: 'Open in Google Maps',
    kmTotal: 'km on the road',
    stops: 'stops',
    km: 'km',
    staysTitle: 'Where you stay',
    included: 'What is included',
    includedList: [
      'Airport meet & greet and drop-off',
      'Hotel accommodation',
      'Private transport for the whole trip',
      'Fuel and driver services',
      'The sightseeing tours listed in the program',
      'Help with arranging winter activities',
    ],
    notIncluded: 'What is not included',
    notIncludedList: ['International air tickets', 'Travel insurance', 'Personal expenses and shopping'],
    back: 'All tours',
    close: 'Close',
    askTitle: 'Interested in this tour?',
    askText: 'Send a request — we will calculate the price for your dates and group.',
  },
  ar: {
    details: 'تفاصيل الجولة',
    book: 'احجز الآن',
    duration: 'المدة',
    days: (n) => (n === 1 ? 'يوم واحد' : n === 2 ? 'يومان' : n <= 10 ? `${n} أيام` : `${n} يومًا`),
    group: 'المجموعة',
    groupValue: 'العائلات والمجموعات الصغيرة',
    type: 'نوع الجولة',
    typeWinter: 'جولة شتوية',
    typeRegular: 'جولة خاصة',
    route: 'المسار',
    language: 'لغة المرشد',
    languageValue: 'العربية، الإنجليزية، الروسية',
    stay: 'الإقامة',
    stayValue: 'فنادق 4★ أو 5★ حسب اختيارك',
    home: 'الرئيسية',
    tours: 'البرامج',
    about: 'عن الجولة',
    program: 'المسار والبرنامج اليومي',
    mapCta: 'عرض المسار على الخريطة',
    googleCta: 'فتح المسار في خرائط Google',
    kmTotal: 'كم على الطريق',
    stops: 'محطات',
    km: 'كم',
    staysTitle: 'توزيع الإقامة',
    included: 'ما يشمله البرنامج',
    includedList: [
      'الاستقبال والتوديع من وإلى المطار',
      'الإقامة الفندقية',
      'المواصلات الخاصة طوال الرحلة',
      'الوقود وخدمات السائق',
      'الجولات السياحية المذكورة في البرنامج',
      'المساعدة في تنظيم الأنشطة الشتوية',
    ],
    notIncluded: 'ما لا يشمله البرنامج',
    notIncludedList: ['تذاكر الطيران الدولية', 'التأمين السياحي', 'المصاريف الشخصية والتسوق'],
    back: 'كل البرامج',
    close: 'إغلاق',
    askTitle: 'هل أعجبتك هذه الجولة؟',
    askText: 'أرسل طلبك وسنحسب السعر حسب مواعيدك وعدد المسافرين.',
  },
};

const daysOf = (pkg: TourPackage) => Number(pkg.durationBadge.replace(/\D+/g, '')) || pkg.itinerary.length;
const imageOf = (id: string) => TOUR_IMAGES[id] ?? FALLBACK_IMAGE;

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 text-[#123E63] shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-bold text-slate-800">{label}</p>
        <p className="text-sm text-[#123E63]">{value}</p>
      </div>
    </div>
  );
}

export function TourCard({
  pkg,
  lang,
  onDetails,
  onBook,
}: {
  pkg: TourPackage;
  lang: Lang;
  onDetails: () => void;
  onBook: () => void;
}) {
  const ui = UI[lang];
  const winter = isWinter(pkg.id);
  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.18)] transition-shadow">
      <button type="button" onClick={onDetails} className="relative block aspect-[16/10] bg-slate-100 overflow-hidden group">
        <img
          src={imageOf(pkg.id)}
          alt={pkg.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 start-3 inline-flex items-center px-3 py-1 rounded-full bg-[#123E63] text-white text-xs font-bold">
          {winter ? ui.typeWinter : ui.typeRegular}
        </span>
      </button>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="text-lg sm:text-xl font-bold text-[#123E63] text-center leading-snug">{pkg.title}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed text-center line-clamp-2">{pkg.summary}</p>

        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
          <Fact icon={<Clock className="w-4 h-4" />} label={ui.duration} value={ui.days(daysOf(pkg))} />
          <Fact icon={<Mountain className="w-4 h-4" />} label={ui.type} value={winter ? ui.typeWinter : ui.typeRegular} />
          <Fact icon={<Users className="w-4 h-4" />} label={ui.group} value={ui.groupValue} />
          <Fact icon={<Home className="w-4 h-4" />} label={ui.stay} value={ui.stayValue} />
        </div>

        <div className="mt-auto pt-6 space-y-2.5">
          <button
            type="button"
            onClick={onBook}
            className="w-full py-3 px-5 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold transition-colors"
          >
            {ui.book}
          </button>
          <button
            type="button"
            onClick={onDetails}
            className="w-full py-3 px-5 rounded-lg border-2 border-[#123E63] text-[#123E63] hover:bg-[#123E63] hover:text-white text-sm font-bold transition-colors"
          >
            {ui.details}
          </button>
        </div>
      </div>
    </article>
  );
}

export function TourDetailsPage({
  pkg,
  lang,
  others,
  onClose,
  onOpenOther,
  onOpenMap,
  onBook,
}: {
  pkg: TourPackage;
  lang: Lang;
  others: TourPackage[];
  onClose: () => void;
  onOpenOther: (id: string) => void;
  onOpenMap: () => void;
  onBook: () => void;
}) {
  const ui = UI[lang];
  const winter = isWinter(pkg.id);
  const hasRoute = !!PROGRAM_ROUTES[pkg.id];
  const legs = hasRoute ? dayLegs(pkg.id) : [];
  const Back = lang === 'ar' ? ArrowRight : ArrowLeft;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  useEffect(() => {
    document.getElementById('tour-details-scroll')?.scrollTo({ top: 0 });
  }, [pkg.id]);

  return (
    <div
      id="tour-details-scroll"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-details-title"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[45] bg-white overflow-y-auto"
    >
      {/* Верхняя полоса */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#123E63] hover:underline"
          >
            <Back className="w-4 h-4" />
            {ui.back}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.close}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-28">
        <nav className="pt-4 text-xs text-slate-500" aria-label="breadcrumb">
          <button type="button" onClick={onClose} className="hover:underline">
            {ui.home}
          </button>
          {' › '}
          <button type="button" onClick={onClose} className="hover:underline">
            {ui.tours}
          </button>
          {' › '}
          <span>{pkg.title}</span>
        </nav>

        <p className="mt-5 text-center text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
          {winter ? ui.typeWinter : ui.typeRegular}
        </p>
        <h1 id="tour-details-title" className="mt-1 text-center text-2xl sm:text-4xl font-bold text-[#123E63] leading-tight">
          {pkg.title}
        </h1>
        <p className="mt-2 text-center text-sm text-slate-500">{pkg.subtitle}</p>

        <div className="mt-6 lg:grid lg:grid-cols-[1fr_320px] lg:gap-8 lg:items-start">
          <div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] bg-slate-100">
              <img src={imageOf(pkg.id)} alt={pkg.title} className="w-full h-full object-cover" />
            </div>

            <div className="mt-8 rounded-2xl bg-[#F4F7FA] p-5 sm:p-7">
              <h2 className="text-lg font-bold text-[#123E63]">{ui.about}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{pkg.summary}</p>
            </div>

            <h2 className="mt-10 text-xl sm:text-2xl font-bold text-[#123E63]">{ui.program}</h2>

            {hasRoute && (
              <div className="mt-4 rounded-2xl bg-[#0B2536] text-white p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-8">
                  <div>
                    <p className="text-2xl font-bold tabular-nums">{daysOf(pkg)}</p>
                    <p className="text-xs text-white/70">{ui.duration}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenMap}
                  className="inline-flex items-center gap-2 py-2.5 px-4 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold"
                >
                  <MapIcon className="w-4 h-4" />
                  {ui.mapCta}
                </button>
                <a
                  href={googleMapsRouteUrl(pkg.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-4 rounded-lg bg-white hover:bg-slate-100 text-[#0B2536] text-sm font-bold"
                >
                  <MapPin className="w-4 h-4 text-[#EA4335]" />
                  {ui.googleCta}
                </a>
              </div>
            )}

            <ol className="mt-6 space-y-6">
              {pkg.itinerary.map((step, i) => {
                const places = (PROGRAM_ROUTES[pkg.id]?.[i] ?? []).map((p) => PLACES[p].name[lang]);
                return (
                  <li key={step.day} className="flex gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#0B2536] text-white text-sm font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                      {i + 1}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="font-bold text-slate-900">{step.day}</p>
                      {places.length > 0 && <p className="text-xs text-slate-500 mt-0.5">{[...new Set(places)].join(' — ')}</p>}
                      <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700">{step.plan}</p>
                      {(legs[i] ?? []).map((leg) => (
                        <a
                          key={leg.from + leg.to}
                          href={googleMapsLegUrl(leg.from, leg.to)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 tabular-nums"
                        >
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#EA4335] text-white text-[10px] font-bold">{i + 1}</span>
                          {PLACES[leg.from].name[lang]} {lang === 'ar' ? '←' : '→'} {PLACES[leg.to].name[lang]} · ≈{leg.km} {ui.km}
                          <MapPin className="w-3.5 h-3.5 text-[#EA4335]" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>

            {pkg.stays && pkg.stays.length > 0 && (
              <div className="mt-10 rounded-2xl border-s-4 border-[#D4AF37] bg-[#FBF7EA] p-5">
                <h2 className="text-lg font-bold text-[#123E63]">{ui.staysTitle}</h2>
                <ul className="mt-2 space-y-1.5">
                  {pkg.stays.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] text-slate-700">
                      <Home className="w-4 h-4 mt-1 text-[#123E63] shrink-0" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 grid sm:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-bold text-[#123E63]">{ui.included}</h2>
                <ul className="mt-3 space-y-2.5">
                  {(pkg.included ?? ui.includedList).map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] text-slate-700">
                      <Check className="w-4 h-4 mt-1 text-[#123E63] shrink-0" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#123E63]">{ui.notIncluded}</h2>
                <ul className="mt-3 space-y-2.5">
                  {ui.notIncludedList.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] text-slate-700">
                      <X className="w-4 h-4 mt-1 text-slate-400 shrink-0" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Факты о туре */}
          <aside className="mt-8 lg:mt-0 lg:sticky lg:top-20 rounded-2xl border border-slate-200 p-5 space-y-4">
            <Fact icon={<Clock className="w-4 h-4" />} label={ui.duration} value={ui.days(daysOf(pkg))} />
            <Fact icon={<Mountain className="w-4 h-4" />} label={ui.type} value={winter ? ui.typeWinter : ui.typeRegular} />
            <Fact icon={<MapPin className="w-4 h-4" />} label={ui.route} value={pkg.subtitle} />
            <Fact icon={<Users className="w-4 h-4" />} label={ui.group} value={ui.groupValue} />
            <Fact icon={<Globe className="w-4 h-4" />} label={ui.language} value={ui.languageValue} />
            <Fact icon={<Home className="w-4 h-4" />} label={ui.stay} value={ui.stayValue} />
            <div className="pt-2 border-t border-slate-200">
              <p className="font-bold text-slate-900">{ui.askTitle}</p>
              <p className="mt-1 text-sm text-slate-600">{ui.askText}</p>
              <button
                type="button"
                onClick={onBook}
                className="mt-3 w-full py-3 px-5 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold"
              >
                {ui.book}
              </button>
            </div>
          </aside>
        </div>

        {others.length > 0 && (
          <section className="mt-14">
            <h2 className="text-center text-xl sm:text-2xl font-bold text-[#123E63]">{ui.tours}</h2>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.slice(0, 3).map((o) => (
                <TourCard key={o.id} pkg={o} lang={lang} onDetails={() => onOpenOther(o.id)} onBook={onBook} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Кнопка внизу на телефоне */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-10 bg-white/95 backdrop-blur border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={onBook}
          className="w-full py-3.5 rounded-lg bg-[#D4AF37] text-[#0B2536] text-sm font-bold"
        >
          {ui.book}
        </button>
      </div>
    </div>
  );
}
