// Coordinates and route data for the day-by-day program maps.
// Lines between points are approximate (they follow the main roads only roughly).

export type PlaceId =
  | 'manas'
  | 'bishkek'
  | 'alaArcha'
  | 'burana'
  | 'chonKemin'
  | 'cholponAta'
  | 'karakol'
  | 'jetiOguz'
  | 'barskoon'
  | 'suusamyr'
  | 'chunkurchak'
  | 'alamedin'
  | 'kashkaSuu'
  | 'karakolSki'
  | 'jyrgalan';

type Lang = 'ar' | 'en' | 'ru';

export const PLACES: Record<PlaceId, { lat: number; lng: number; name: Record<Lang, string> }> = {
  manas: {
    lat: 43.0613,
    lng: 74.4776,
    name: { ar: 'مطار ماناس', en: 'Manas Airport', ru: 'Аэропорт Манас' },
  },
  bishkek: {
    lat: 42.8746,
    lng: 74.5698,
    name: { ar: 'بيشكيك', en: 'Bishkek', ru: 'Бишкек' },
  },
  alaArcha: {
    lat: 42.6417,
    lng: 74.4895,
    name: { ar: 'حديقة آلا-أرتشا الوطنية', en: 'Ala-Archa National Park', ru: 'Нацпарк Ала-Арча' },
  },
  burana: {
    lat: 42.7463,
    lng: 75.25,
    name: { ar: 'برج بورانا', en: 'Burana Tower', ru: 'Башня Бурана' },
  },
  chonKemin: {
    lat: 42.73,
    lng: 76.0,
    name: { ar: 'وادي تشون-كيمين', en: 'Chon-Kemin Valley', ru: 'Долина Чон-Кемин' },
  },
  cholponAta: {
    lat: 42.649,
    lng: 77.083,
    name: { ar: 'إيسيك-كول (تشولبون-آتا)', en: 'Issyk-Kul (Cholpon-Ata)', ru: 'Иссык-Куль (Чолпон-Ата)' },
  },
  karakol: {
    lat: 42.4907,
    lng: 78.3936,
    name: { ar: 'كاراكول', en: 'Karakol', ru: 'Каракол' },
  },
  jetiOguz: {
    lat: 42.336,
    lng: 78.229,
    name: { ar: 'صخور جيتي-أوغوز', en: 'Jeti-Oguz Rocks', ru: 'Скалы Джеты-Огуз' },
  },
  barskoon: {
    lat: 42.06,
    lng: 77.61,
    name: { ar: 'شلالات بارسكون', en: 'Barskoon Waterfalls', ru: 'Водопады Барскоон' },
  },
  suusamyr: {
    lat: 42.18,
    lng: 73.95,
    name: { ar: 'وادي سوسامير', en: 'Suusamyr Valley', ru: 'Долина Суусамыр' },
  },
  chunkurchak: {
    lat: 42.635,
    lng: 74.62,
    name: { ar: 'تشونغورچاك', en: 'Chunkurchak', ru: 'Чункурчак' },
  },
  jyrgalan: {
    lat: 42.61,
    lng: 78.93,
    name: { ar: 'منتجع آلا توو – جيرغالان', en: 'Ala-Too resort (Jyrgalan)', ru: 'Курорт Ала-Тоо (Джыргалан)' },
  },
  karakolSki: {
    lat: 42.425,
    lng: 78.52,
    name: { ar: 'منتجع كاراكول للتزلج', en: 'Karakol Ski Resort', ru: 'Горнолыжная база Каракол' },
  },
  kashkaSuu: {
    lat: 42.645,
    lng: 74.53,
    name: { ar: 'وادي قشق سوو', en: 'Kashka-Suu Gorge', ru: 'Ущелье Кашка-Суу' },
  },
  alamedin: {
    lat: 42.58,
    lng: 74.69,
    name: { ar: 'وادي علم الدين', en: 'Alamedin Gorge', ru: 'Аламединское ущелье' },
  },
};

// For each program, the places visited in each itinerary step (same order as the steps).
export const PROGRAM_ROUTES: Record<string, PlaceId[][]> = {
  'program-winter-8d': [['manas', 'bishkek', 'alaArcha', 'bishkek'], ['chunkurchak', 'bishkek'], ['karakol'], ['jetiOguz', 'karakol'], ['karakolSki', 'karakol'], ['jyrgalan', 'karakol'], ['bishkek'], ['manas']],
  'program-winter-7d': [['manas', 'bishkek', 'alaArcha', 'bishkek'], ['chunkurchak', 'bishkek'], ['karakol'], ['jetiOguz', 'karakol'], ['karakolSki', 'karakol'], ['bishkek'], ['manas']],
  'program-winter-6d': [['manas', 'bishkek', 'alaArcha', 'bishkek'], ['chunkurchak', 'bishkek'], ['alamedin', 'bishkek'], ['kashkaSuu', 'bishkek'], ['burana', 'bishkek'], ['manas']],
  'program-winter-5d': [['manas', 'bishkek', 'alaArcha', 'bishkek'], ['chunkurchak', 'bishkek'], ['alamedin', 'bishkek'], ['kashkaSuu', 'bishkek'], ['manas']],
  'program-winter-4d': [['manas', 'bishkek', 'alaArcha', 'bishkek'], ['chunkurchak', 'bishkek'], ['alamedin', 'bishkek'], ['manas']],
  'program-5d': [['manas', 'bishkek'], ['alaArcha'], ['chonKemin'], ['bishkek', 'manas']],
  'program-6d': [['manas', 'bishkek'], ['alaArcha'], ['cholponAta'], ['bishkek', 'manas']],
  'program-7d': [['bishkek', 'alaArcha'], ['cholponAta'], ['jetiOguz', 'barskoon'], ['bishkek', 'manas']],
  'program-8d': [
    ['bishkek', 'alaArcha', 'burana'],
    ['cholponAta'],
    ['karakol', 'jetiOguz', 'barskoon'],
    ['chonKemin', 'bishkek', 'manas'],
  ],
  'program-9d': [['manas', 'bishkek', 'alaArcha'], ['cholponAta', 'karakol'], ['suusamyr'], ['bishkek', 'manas']],
  'program-10d': [
    ['manas', 'bishkek', 'alaArcha', 'burana'],
    ['cholponAta', 'karakol', 'jetiOguz'],
    ['suusamyr'],
    ['bishkek', 'manas'],
  ],
};

type LatLng = [number, number];

// Rough road waypoints so the line does not cut straight across mountain ranges.
const BALYKCHY: LatLng = [42.46, 76.18];
const KARA_BALTA: LatLng = [42.81, 73.85];
const TYUP: LatLng = [42.73, 78.37];

const CHUI: PlaceId[] = ['manas', 'bishkek', 'alaArcha', 'burana', 'chonKemin', 'chunkurchak', 'alamedin', 'kashkaSuu'];
const ISSYK: PlaceId[] = ['cholponAta', 'karakol', 'jetiOguz', 'barskoon', 'karakolSki', 'jyrgalan'];

const CHOLPON_ATA: LatLng = [42.649, 77.083];
const EAST: PlaceId[] = ['karakol', 'jetiOguz', 'karakolSki', 'jyrgalan'];

function via(a: PlaceId, b: PlaceId): LatLng[] {
  const raw = viaRaw(a, b);
  // From the east end of the lake, go west along the north shore, not across the water.
  if (raw[0] === BALYKCHY && EAST.includes(a)) return [TYUP, CHOLPON_ATA, ...raw];
  if (raw[raw.length - 1] === BALYKCHY && EAST.includes(b)) return [...raw, CHOLPON_ATA, TYUP];
  return raw;
}

function viaRaw(a: PlaceId, b: PlaceId): LatLng[] {
  const pts: LatLng[] = [];
  if (a === 'suusamyr' || b === 'suusamyr') {
    const other = a === 'suusamyr' ? b : a;
    if (ISSYK.includes(other)) {
      return a === 'suusamyr' ? [KARA_BALTA, BALYKCHY] : [BALYKCHY, KARA_BALTA];
    }
    return [KARA_BALTA];
  }
  const crossesBasin = (CHUI.includes(a) && ISSYK.includes(b)) || (ISSYK.includes(a) && CHUI.includes(b));
  if (crossesBasin) pts.push(BALYKCHY);
  const northEast = (x: PlaceId, y: PlaceId) =>
    x === 'cholponAta' && (y === 'karakol' || y === 'jetiOguz');
  if (northEast(a, b) || northEast(b, a)) pts.push(TYUP);
  return pts;
}

export function routeStops(programId: string): PlaceId[] {
  const steps = PROGRAM_ROUTES[programId] ?? [];
  const out: PlaceId[] = [];
  for (const step of steps) {
    for (const id of step) {
      if (out[out.length - 1] !== id) out.push(id);
    }
  }
  return out;
}

export function routeLine(stops: PlaceId[]): LatLng[] {
  const line: LatLng[] = [];
  stops.forEach((id, i) => {
    if (i > 0) line.push(...via(stops[i - 1], id));
    line.push([PLACES[id].lat, PLACES[id].lng]);
  });
  return line;
}

// Approximate road distances in km between neighbouring stops (either direction).
const LEG_KM: Record<string, number> = {
  'manas|bishkek': 30,
  'bishkek|chunkurchak': 35,
  'bishkek|alamedin': 45,
  'bishkek|kashkaSuu': 35,
  'bishkek|karakol': 400,
  'karakol|karakolSki': 15,
  'karakol|jyrgalan': 60,
  'bishkek|alaArcha': 40,
  'bishkek|burana': 80,
  'alaArcha|burana': 115,
  'bishkek|chonKemin': 150,
  'burana|chonKemin': 90,
  'chonKemin|cholponAta': 150,
  'bishkek|cholponAta': 260,
  'alaArcha|cholponAta': 290,
  'burana|cholponAta': 190,
  'cholponAta|karakol': 150,
  'karakol|jetiOguz': 30,
  'jetiOguz|barskoon': 85,
  'barskoon|bishkek': 340,
  'barskoon|chonKemin': 210,
  'karakol|suusamyr': 520,
  'jetiOguz|suusamyr': 550,
  'cholponAta|suusamyr': 380,
  'suusamyr|bishkek': 160,
  'alaArcha|chonKemin': 190,
  'cholponAta|jetiOguz': 180,
};

export function legKm(a: PlaceId, b: PlaceId): number {
  return LEG_KM[`${a}|${b}`] ?? LEG_KM[`${b}|${a}`] ?? 0;
}

export interface Leg {
  from: PlaceId;
  to: PlaceId;
  km: number;
}

// Legs travelled in each itinerary step: every leg that arrives at one of that step's stops.
export function stepLegs(programId: string): Leg[][] {
  const steps = PROGRAM_ROUTES[programId] ?? [];
  const result: Leg[][] = [];
  let prev: PlaceId | null = null;
  for (const step of steps) {
    const legs: Leg[] = [];
    for (const id of step) {
      if (prev && prev !== id) legs.push({ from: prev, to: id, km: legKm(prev, id) });
      prev = id;
    }
    result.push(legs);
  }
  return result;
}

export function totalKm(programId: string): number {
  return stepLegs(programId).flat().reduce((sum, l) => sum + l.km, 0);
}

// One numbered map pin per itinerary day: the day's main place (not the airport / Bishkek base,
// unless the day stays in the city). Days that share a place share one pin, e.g. "6, 7".
export interface DayMark {
  place: PlaceId;
  days: number[];
}
export function dayMarks(programId: string): DayMark[] {
  const steps = PROGRAM_ROUTES[programId] ?? [];
  const out: DayMark[] = [];
  steps.forEach((step, i) => {
    const main = step.find((id) => id !== 'manas' && id !== 'bishkek') ?? 'bishkek';
    const found = out.find((m) => m.place === main);
    if (found) found.days.push(i + 1);
    else out.push({ place: main, days: [i + 1] });
  });
  return out;
}

// One distance per day: from where the day starts (Bishkek or the previous night's town) to the
// day's main place. City days show the drive to the airport if the day ends there.
export function dayLegs(programId: string): Leg[][] {
  const steps = PROGRAM_ROUTES[programId] ?? [];
  let base: PlaceId = 'bishkek';
  return steps.map((step) => {
    const main = step.find((id) => id !== 'manas' && id !== 'bishkek') ?? 'bishkek';
    let leg: Leg | null = null;
    if (main !== base) leg = { from: base, to: main, km: legKm(base, main) };
    else if (step.includes('manas') && step[step.length - 1] === 'manas') leg = { from: 'bishkek', to: 'manas', km: legKm('bishkek', 'manas') };
    const last = step[step.length - 1];
    base = last === 'manas' ? 'bishkek' : last;
    return leg && leg.km > 0 ? [leg] : [];
  });
}

// A Google Maps driving route (opens the Google Maps app on phones): airport → each day's place → airport.
export function googleMapsRouteUrl(programId: string): string {
  const seq: PlaceId[] = [];
  for (const m of dayMarksInOrder(programId)) if (seq[seq.length - 1] !== m) seq.push(m);
  const ll = (id: PlaceId) => `${PLACES[id].lat},${PLACES[id].lng}`;
  const params = new URLSearchParams({
    api: '1',
    origin: ll('manas'),
    destination: ll('manas'),
    travelmode: 'driving',
  });
  const way = seq.filter((id) => id !== 'manas').slice(0, 9);
  if (way.length) params.set('waypoints', way.map(ll).join('|'));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function dayMarksInOrder(programId: string): PlaceId[] {
  return (PROGRAM_ROUTES[programId] ?? []).map(
    (step) => step.find((id) => id !== 'manas' && id !== 'bishkek') ?? 'bishkek',
  );
}

// Google Maps driving directions for one day's drive.
export function googleMapsLegUrl(from: PlaceId, to: PlaceId): string {
  const ll = (id: PlaceId) => `${PLACES[id].lat},${PLACES[id].lng}`;
  return `https://www.google.com/maps/dir/?${new URLSearchParams({ api: '1', origin: ll(from), destination: ll(to), travelmode: 'driving' })}`;
}
