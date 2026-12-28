import { useEffect, useState } from 'react';
import { PLACES, type PlaceId } from './routes';

type Lang = 'ar' | 'en' | 'ru';

// Places shown in the running weather line (Bishkek first).
const SPOTS: PlaceId[] = ['bishkek', 'alaArcha', 'chunkurchak', 'cholponAta', 'karakol'];

const LABEL: Record<Lang, { title: string; now: string; feels: string }> = {
  ru: { title: 'Погода сейчас', now: 'сейчас', feels: 'ощущается' },
  en: { title: 'Weather now', now: 'now', feels: 'feels like' },
  ar: { title: 'الطقس الآن', now: 'الآن', feels: 'المحسوسة' },
};

// WMO weather codes → icon + words.
function describe(code: number, lang: Lang): [string, string] {
  const t = (ru: string, en: string, ar: string) => (lang === 'ru' ? ru : lang === 'en' ? en : ar);
  if (code === 0) return ['☀️', t('ясно', 'clear', 'صافٍ')];
  if (code <= 2) return ['🌤️', t('малооблачно', 'partly cloudy', 'غائم جزئياً')];
  if (code === 3) return ['☁️', t('пасмурно', 'cloudy', 'غائم')];
  if (code <= 48) return ['🌫️', t('туман', 'fog', 'ضباب')];
  if (code <= 57) return ['🌦️', t('морось', 'drizzle', 'رذاذ')];
  if (code <= 67) return ['🌧️', t('дождь', 'rain', 'مطر')];
  if (code <= 77) return ['❄️', t('снег', 'snow', 'ثلج')];
  if (code <= 82) return ['🌧️', t('ливень', 'showers', 'زخات مطر')];
  if (code <= 86) return ['🌨️', t('снегопад', 'snow showers', 'تساقط ثلوج')];
  return ['⛈️', t('гроза', 'thunderstorm', 'عاصفة رعدية')];
}

interface Now {
  temp: number;
  code: number;
  min: number;
  max: number;
}

export default function WeatherTicker({ lang }: { lang: Lang }) {
  const [data, setData] = useState<Now[] | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () => {
      const lat = SPOTS.map((p) => PLACES[p].lat).join(',');
      const lng = SPOTS.map((p) => PLACES[p].lng).join(',');
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max&forecast_days=1&timezone=Asia%2FBishkek`,
      )
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((json) => {
          const list = Array.isArray(json) ? json : [json];
          const rows: Now[] = list.map((j) => ({
            temp: Math.round(j.current.temperature_2m),
            code: j.current.weather_code,
            min: Math.round(j.daily.temperature_2m_min[0]),
            max: Math.round(j.daily.temperature_2m_max[0]),
          }));
          if (alive && rows.length === SPOTS.length) setData(rows);
        })
        .catch(() => {});
    };
    load();
    const id = window.setInterval(load, 15 * 60 * 1000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  if (!data) return null;
  const l = LABEL[lang];
  const deg = (n: number) => `${n > 0 ? '+' : ''}${n}°`;
  const items = data.map((d, i) => {
    const [icon, words] = describe(d.code, lang);
    return (
      <span key={i} className="inline-flex items-center gap-1.5 px-5 whitespace-nowrap">
        <span aria-hidden="true">{icon}</span>
        <b className="font-bold text-white">{PLACES[SPOTS[i]].name[lang]}</b>
        <span dir="ltr" className="font-bold text-[#D4AF37] tabular-nums">{deg(d.temp)}</span>
        <span className="text-sky-100/80">
          {words} · <span dir="ltr" className="tabular-nums">{deg(d.min)} / {deg(d.max)}</span>
        </span>
        <span className="ps-5 text-white/30" aria-hidden="true">•</span>
      </span>
    );
  });

  return (
    <div
      dir="ltr"
      className="relative overflow-hidden bg-[#0B2536] text-xs sm:text-[13px] py-1.5 border-t border-white/10"
      aria-label={l.title}
    >
      <div className={`weather-track flex w-max ${lang === 'ar' ? 'weather-rtl' : ''}`}>
        {/* two copies so the line loops without a gap */}
        <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex">
          <span className="inline-flex items-center px-5 font-bold text-[#D4AF37] whitespace-nowrap">🌡️ {l.title}</span>
          {items}
        </div>
        <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex" aria-hidden="true">
          <span className="inline-flex items-center px-5 font-bold text-[#D4AF37] whitespace-nowrap">🌡️ {l.title}</span>
          {items}
        </div>
      </div>
    </div>
  );
}
