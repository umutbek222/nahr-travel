import { Users, MoonStar, Mountain, Landmark, Plane, Clock, Waves, Snowflake, Utensils, ShieldCheck, Tent, Banknote } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

type Lang = 'ar' | 'en' | 'ru';

interface Copy {
  kicker: string;
  heading: string;
  intro: string;
  whereTitle: string;
  where: string;
  stats: { value: string; label: string }[];
  tourismTitle: string;
  tourism: { title: string; text: string }[];
  facts: { label: string; value: string }[];
  note: string;
  more: string;
  less: string;
}

const STAT_ICONS = [Users, MoonStar, Mountain, Landmark];
const TOURISM_ICONS = [Waves, Snowflake, Tent, Utensils, ShieldCheck, Plane];
const FACT_ICONS = [Clock, Banknote, Landmark];

const COPY: Record<Lang, Copy> = {
  ru: {
    kicker: 'Знакомьтесь',
    heading: 'Кыргызстан — страна небесных гор',
    intro:
      'Кыргызстан — горная страна в самом сердце Центральной Азии. Заснеженные вершины Тянь-Шаня, хвойные ущелья, горячие источники и озеро Иссык-Куль делают её одним из самых живописных уголков мира, а гостеприимство и мусульманские традиции — близкой и комфортной для гостей из арабских стран.',
    whereTitle: 'Где находится',
    where:
      'В Центральной Азии, без выхода к морю. Граничит с Казахстаном на севере, Китаем на востоке, Таджикистаном на юге и Узбекистаном на западе. Столица — Бишкек.',
    stats: [
      { value: '≈7,3 млн', label: 'население' },
      { value: '≈90%', label: 'население — мусульмане (сунниты)' },
      { value: '>90%', label: 'территории занимают горы' },
      { value: '199 951 км²', label: 'площадь страны' },
    ],
    tourismTitle: 'Чем Кыргызстан привлекает туристов',
    tourism: [
      { title: 'Природа, реки и озёра', text: 'Чистые горные реки, озёра и водопады, свежий воздух и тишина — гости очень любят здешнюю природу.' },
      { title: 'Зима и горнолыжные курорты', text: 'Каракол, Чункурчак, Джыргалан: снег с декабря по март, канатные дороги.' },
      { title: 'Кочевая культура', text: 'Юрты, конные прогулки, национальная кухня и знаменитое гостеприимство.' },
      { title: 'Халяль-питание', text: 'Большинство населения — мусульмане, халяль-еда доступна повсюду.' },
      { title: 'Спокойно и безопасно', text: 'Дружелюбные люди и уважение к семейным ценностям и традициям.' },
      { title: 'Близко из стран Залива', text: 'Прямые рейсы из ОАЭ — около 4 часов в пути.' },
    ],
    facts: [
      { label: 'Время', value: 'UTC+6' },
      { label: 'Валюта', value: 'кыргызский сом (KGS)' },
      { label: 'Языки', value: 'кыргызский, русский' },
    ],
    note: 'Цифры приблизительные.',
    more: 'Подробнее о Кыргызстане',
    less: 'Свернуть',
  },
  en: {
    kicker: 'Meet the country',
    heading: 'Kyrgyzstan — the land of celestial mountains',
    intro:
      'Kyrgyzstan is a mountain country in the heart of Central Asia. The snowy peaks of the Tian Shan, spruce-filled gorges, hot springs and Lake Issyk-Kul make it one of the most scenic places on earth, while its hospitality and Muslim traditions make it close and comfortable for guests from the Arab world.',
    whereTitle: 'Where it is',
    where:
      'In Central Asia, landlocked. It borders Kazakhstan to the north, China to the east, Tajikistan to the south and Uzbekistan to the west. The capital is Bishkek.',
    stats: [
      { value: '≈7.3M', label: 'population' },
      { value: '≈90%', label: 'of the population are Muslims (Sunni)' },
      { value: '>90%', label: 'of the territory is mountains' },
      { value: '199,951 km²', label: 'total area' },
    ],
    tourismTitle: 'Why travellers love Kyrgyzstan',
    tourism: [
      { title: 'Nature, rivers & lakes', text: 'Clear mountain rivers, lakes and waterfalls, fresh air and silence — guests love the nature here.' },
      { title: 'Winter & ski resorts', text: 'Karakol, Chunkurchak, Jyrgalan: snow from December to March and cable cars.' },
      { title: 'Nomad culture', text: 'Yurts, horse riding, national cuisine and legendary hospitality.' },
      { title: 'Halal food', text: 'Most people are Muslims, so halal food is available everywhere.' },
      { title: 'Calm and safe', text: 'Friendly people and respect for family values and traditions.' },
      { title: 'Close to the Gulf', text: 'Direct flights from the UAE — about 4 hours.' },
    ],
    facts: [
      { label: 'Time zone', value: 'UTC+6' },
      { label: 'Currency', value: 'Kyrgyz som (KGS)' },
      { label: 'Languages', value: 'Kyrgyz, Russian' },
    ],
    note: 'Figures are approximate.',
    more: 'Learn more about Kyrgyzstan',
    less: 'Show less',
  },
  ar: {
    kicker: 'تعرّف على البلد',
    heading: 'قيرغيزستان — بلد الجبال السماوية',
    intro:
      'قيرغيزستان بلد جبلي في قلب آسيا الوسطى. قمم جبال تيان شان المكسوة بالثلوج، والوديان المليئة بأشجار التنوب، والينابيع الحارة، وبحيرة إيسيك كول تجعلها من أجمل بقاع العالم، فيما تجعلها الضيافة والتقاليد الإسلامية وجهة قريبة ومريحة للزوار من الدول العربية.',
    whereTitle: 'أين تقع',
    where:
      'في آسيا الوسطى، دون منفذ على البحر. تحدّها كازاخستان من الشمال، والصين من الشرق، وطاجيكستان من الجنوب، وأوزبكستان من الغرب. العاصمة: بيشكيك.',
    stats: [
      { value: '≈7.3 مليون', label: 'عدد السكان' },
      { value: '≈90%', label: 'من السكان مسلمون (من أهل السنة)' },
      { value: '+90%', label: 'من مساحة البلاد جبال' },
      { value: '199,951 كم²', label: 'مساحة البلاد' },
    ],
    tourismTitle: 'لماذا يحب السياح قيرغيزستان',
    tourism: [
      { title: 'الطبيعة والأنهار والبحيرات', text: 'أنهار جبلية صافية وبحيرات وشلالات، وهواء نقي وهدوء — يعشق الزوار طبيعتها الخلابة.' },
      { title: 'الشتاء ومنتجعات التزلج', text: 'كاراكول وتشونكورچاك وجيرغالان: ثلوج من ديسمبر إلى مارس وتلفريك.' },
      { title: 'ثقافة البدو', text: 'خيام تقليدية (يورت) وركوب الخيل والمطبخ المحلي وضيافة أصيلة.' },
      { title: 'طعام حلال', text: 'غالبية السكان مسلمون، والطعام الحلال متوفر في كل مكان.' },
      { title: 'هدوء وأمان', text: 'شعب ودود يحترم القيم العائلية والتقاليد.' },
      { title: 'قريبة من دول الخليج', text: 'رحلات مباشرة من الإمارات — حوالي 4 ساعات.' },
    ],
    facts: [
      { label: 'التوقيت', value: 'UTC+6' },
      { label: 'العملة', value: 'السوم القيرغيزي (KGS)' },
      { label: 'اللغات', value: 'القيرغيزية والروسية' },
    ],
    note: 'الأرقام تقريبية.',
    more: 'اعرف المزيد عن قيرغيزستان',
    less: 'إخفاء التفاصيل',
  },
};

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white border border-slate-200/80 ${className}`}>{children}</div>;
}

export default function AboutKyrgyzstan({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const [open, setOpen] = useState(false);
  return (
    <section id="kyrgyzstan" className="py-10 lg:py-14 bg-[#F9FAFB] border-t border-slate-200/70 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="text-4xl leading-none shrink-0" aria-hidden="true">🇰🇬</span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#123E63] mb-1">{c.kicker}</p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900" style={{ textWrap: 'balance' }}>
                {c.heading}
              </h2>
              <p className={`mt-2 text-[15px] text-slate-600 leading-relaxed ${open ? '' : 'line-clamp-2'}`}>{c.intro}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-[#123E63] hover:bg-[#0B2536] text-white text-sm font-bold"
          >
            {open ? c.less : c.more}
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {open && (
        <div className="mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {c.stats.map((s, i) => {
            const Icon = STAT_ICONS[i];
            return (
              <Card key={s.label} className="p-5">
                <Icon className="w-6 h-6 text-[#D4AF37] mb-3" aria-hidden="true" />
                <p dir="ltr" className={`text-xl sm:text-3xl font-extrabold text-[#123E63] tabular-nums whitespace-nowrap ${lang === 'ar' ? 'text-right' : ''}`}>
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-slate-600 leading-snug">{s.label}</p>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="overflow-hidden flex flex-col">
            <iframe
              title={c.whereTitle}
              src={`https://maps.google.com/maps?q=Kyrgyzstan&z=5&hl=${lang}&output=embed`}
              className="w-full h-64 sm:h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-2">{c.whereTitle}</h3>
              <p className="text-[15px] text-slate-600 leading-relaxed">{c.where}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.facts.map((f, i) => {
                  const Icon = FACT_ICONS[i];
                  return (
                    <span key={f.label} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-700">
                      <Icon className="w-3.5 h-3.5 text-[#123E63]" aria-hidden="true" />
                      <b>{f.label}:</b> {f.value}
                    </span>
                  );
                })}
              </div>
            </div>
          </Card>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{c.tourismTitle}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {c.tourism.map((x, i) => {
                const Icon = TOURISM_ICONS[i];
                return (
                  <Card key={x.title} className="p-4 flex gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#123E63] text-[#D4AF37] inline-flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-bold text-slate-900 text-[15px]">{x.title}</p>
                      <p className="text-sm text-slate-600 leading-snug mt-0.5">{x.text}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-slate-400">{c.note}</p>
          </div>
        </div>
        </div>
        )}
      </div>
    </section>
  );
}
