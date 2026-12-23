import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  Instagram,
  Map as MapIcon,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  MountainSnow,
  Phone,
  Send,
  ShieldCheck,
  Snowflake,
  ThermometerSun,
  TreePine,
  Waves,
  X,
} from 'lucide-react';
import Snowfall from './Snowfall';
import { TourCard, TourDetailsPage } from './TourDetails';
import { PLACES, PROGRAM_ROUTES, routeStops, stepLegs, totalKm } from './routes';

const RouteMap = lazy(() => import('./RouteMap'));

type Language = 'ar' | 'en' | 'ru';
type TourTypeChoice = 'family' | 'private';
type PackageTierChoice = '4-star' | '5-star';

interface DestinationItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  accentColor: string;
  programTitle: string;
  programDuration: string;
  programItinerary: ItineraryStep[];
}

interface ItineraryStep {
  day: string;
  plan: string;
}

interface PackageTierItem {
  id: PackageTierChoice;
  kicker: string;
  title: string;
  subtitle: string;
  features: string[];
  cta: string;
}

interface PackageItem {
  id: string;
  durationBadge: string;
  title: string;
  subtitle: string;
  summary: string;
  itinerary: ItineraryStep[];
  included?: string[];
  stays?: string[];
}

type WinterIcon = 'ski' | 'springs' | 'forest' | 'lake';

interface WinterTourItem {
  id: string;
  icon: WinterIcon;
  title: string;
  location: string;
  description: string;
  highlights: string[];
}

interface PillarItem {
  num: string;
  title: string;
  description: string;
}

interface TestimonialItem {
  name: string;
  origin: string;
  trip: string;
  quote: string;
}

interface TranslationDictionary {
  dir: 'rtl' | 'ltr';
  brand: string;
  nav: {
    home: string;
    destinations: string;
    winter: string;
    packages: string;
    whyUs: string;
    contact: string;
    bookNow: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    exploreCta: string;
    whatsappCta: string;
    whatsappMessage: string;
    winterBadge: string;
    metrics: { value: string; label: string }[];
  };
  destinations: {
    kicker: string;
    heading: string;
    subheading: string;
    planCta: string;
    prevLabel: string;
    nextLabel: string;
    dotsLabel: string;
    modalProgramLabel: string;
    modalBookingLabel: string;
    modalCloseLabel: string;
    selectedDestinationPrefix: string;
    items: DestinationItem[];
  };
  winter: {
    kicker: string;
    heading: string;
    subheading: string;
    seasonLabel: string;
    seasonValue: string;
    cta: string;
    whatsappMessage: string;
    note: string;
    items: WinterTourItem[];
  };
  packages: {
    tiers: {
      kicker: string;
      heading: string;
      subheading: string;
      items: PackageTierItem[];
    };
    kicker: string;
    heading: string;
    subheading: string;
    bookTourCta: string;
    route: {
      cta: string;
      title: string;
      overview: string;
      daysLabel: string;
      placesLabel: string;
      kmUnit: string;
      kmLabel: string;
      mapLabel: string;
      satelliteLabel: string;
      note: string;
      closeLabel: string;
    };
    items: PackageItem[];
  };
  whyUs: {
    kicker: string;
    heading: string;
    subheading: string;
    emeraldPanelTitle: string;
    emeraldPanelBody: string;
    emeraldPanelStat: string;
    emeraldPanelStatLabel: string;
    pillars: PillarItem[];
    testimonialsHeading: string;
    testimonials: TestimonialItem[];
    reviews: {
      emptyTitle: string;
      emptyBody: string;
      formTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      originLabel: string;
      originPlaceholder: string;
      ratingLabel: string;
      textLabel: string;
      textPlaceholder: string;
      submitCta: string;
      whatsappIntro: string;
      errorRequired: string;
      successTitle: string;
      successBody: string;
      anotherCta: string;
    };
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    phoneLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      travelersLabel: string;
      adultsLabel: string;
      childrenLabel: string;
      arrivalDateLabel: string;
      departureDateLabel: string;
      nightsLabel: string;
      calendarDoneLabel: string;
      packageLabel: string;
      packageOptions: { id: PackageTierChoice; label: string }[];
      selectionLabel: string;
      tourTypeOptions: { id: TourTypeChoice; label: string }[];
      notesLabel: string;
      notesPlaceholder: string;
      submitCta: string;
      errorRequired: string;
      errorContact: string;
      errorDates: string;
      successTitle: string;
      successBody: string;
      resetCta: string;
      whatsappIntro: string;
      openWhatsAppCta: string;
    };
  };
  modal: {
    title: string;
    subtitle: string;
    closeLabel: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    contactTitle: string;
    rights: string;
  };
}

const PHONE_NUMBER = '996556123741';
const PHONE_DISPLAY = '+996 556 123 741';
const WHATSAPP_NUMBER = PHONE_NUMBER;
const TELEGRAM_URL = `https://t.me/+${PHONE_NUMBER}`;
const INSTAGRAM_URL = 'https://www.instagram.com/nahr_travel/';
const TIKTOK_URL = 'https://www.tiktok.com/@nahr_travel';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  );
}

// On Android, open the regular WhatsApp app (com.whatsapp) rather than
// WhatsApp Business; if it is not installed, Chrome falls back to wa.me.
// Other platforms get the standard wa.me link.
// Phones open the WhatsApp app in place; desktop opens WhatsApp Web in a new tab.
function openWhatsApp(url: string) {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = url;
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

function buildWhatsAppUrl(message: string): string {
  const text = encodeURIComponent(message);
  const waMe = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  const isAndroid = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
  if (!isAndroid) return waMe;
  return (
    `intent://send/?phone=${WHATSAPP_NUMBER}&text=${text}` +
    `#Intent;scheme=whatsapp;package=com.whatsapp;` +
    `S.browser_fallback_url=${encodeURIComponent(waMe)};end`
  );
}
const LOGO_IMAGE = 'src/assets/images/nahr_logo.png';
const HERO_IMAGE = 'src/assets/images/hero_kyrgyzstan_alpine_1796377770988.jpg';
const DESTINATIONS_BACKDROP_IMAGE =
  'src/assets/images/destinations_tianshan_backdrop_1796400626582.jpg';

const WINTER_ICONS: Record<WinterIcon, React.ComponentType<{ className?: string }>> = {
  ski: MountainSnow,
  springs: ThermometerSun,
  forest: TreePine,
  lake: Waves,
};

const WINTER_FLAKES = [
  { top: '8%', left: '6%', size: 22, opacity: 0.18 },
  { top: '18%', left: '88%', size: 30, opacity: 0.14 },
  { top: '42%', left: '3%', size: 16, opacity: 0.12 },
  { top: '12%', left: '52%', size: 14, opacity: 0.16 },
  { top: '60%', left: '94%', size: 20, opacity: 0.12 },
  { top: '30%', left: '72%', size: 12, opacity: 0.18 },
];

const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ar: {
    dir: 'rtl',
    brand: 'Nahr Travel | النهر للسياحة',
    nav: {
      home: 'الرئيسية',
      destinations: 'الوجهات',
      winter: 'رحلات الشتاء',
      packages: 'البرامج السياحية',
      whyUs: 'لماذا نحن',
      contact: 'تواصل معنا',
      bookNow: 'احجز الآن',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'بيشكك · بحيرة إيسيك كول · جبال تيان شان',
      headline: 'اكتشف سحر الطبيعة في قيرغيزستان برفاهية تليق بعائلتك',
      subheadline:
        'برامج سياحية خاصة ومصممة بعناية للمسافرين والعائلات من دول الخليج والعالم، مع وجبات حلال معتمدة، سيارات دفع رباعي حديثة، ومرشدين يتحدثون العربية بطلاقة.',
      exploreCta: 'استكشف البرامج',
      whatsappCta: 'تواصل عبر واتساب',
      whatsappMessage: 'مرحباً النهر للسياحة، أرغب في الاستفسار عن البرامج السياحية في قيرغيزستان.',
      winterBadge: 'موسم الشتاء 2026/27 · رحلات الشتاء',
      metrics: [
        { value: '100%', label: 'مطاعم وضيافة حلال معتمدة' },
        { value: '4×4', label: 'أسطول سيارات عائلية حديثة' },
      ],
    },
    destinations: {
      kicker: 'الموسم الشتوي 2026/27',
      heading: 'وجهاتنا السياحية',
      subheading:
        'استكشف 4 وجهات شتوية في قيرغيزستان عبر جولة تفاعلية واختر برنامجك المثالي.',
      planCta: 'احجز الآن',
      prevLabel: 'الوجهة السابقة',
      nextLabel: 'الوجهة التالية',
      dotsLabel: 'مؤشر الوجهات',
      modalProgramLabel: 'برنامج الجولة المقترح',
      modalBookingLabel: 'نموذج الحجز والاستفسار',
      modalCloseLabel: 'إغلاق نافذة تفاصيل الجولة',
      selectedDestinationPrefix: 'الوجهة المختارة',
      items: [
        {
          id: 'bishkek',
          image: 'src/assets/images/winter_bishkek.jpg',
          title: 'بيشكيك في الشتاء',
          subtitle: 'ساحة ألا-تو · أضواء العيد · سوق أوش',
          shortDescription:
            'عاصمة مكسوة بالثلوج عند سفوح الجبال: ساحة ألا-تو الاحتفالية ومطاعم حلال دافئة وسوق شرقي.',
          accentColor: '#123E63',
          programTitle: 'برنامج الجولة: بيشكيك في الشتاء',
          programDuration: 'مسار لمدة يومين (يمكن دمجه مع الجبال)',
          programItinerary: [
            {
              day: 'اليوم 1',
              plan: 'الاستقبال في مطار ماناس، تسجيل الدخول في الفندق وجولة مسائية في ساحة ألا-تو.',
            },
            {
              day: 'اليوم 2',
              plan: 'جولة في المدينة: حديقة بانفيلوف، سوق أوش للفواكه المجففة والتوابل، وعشاء من المطبخ المحلي.',
            },
          ],
        },
        {
          id: 'ala-archa',
          image: 'src/assets/images/winter_ala_archa.jpg',
          title: 'ألا-أرتشا في الشتاء',
          subtitle: 'أشجار التنوب المثلجة · نهر جليدي · 40 كم من بيشكيك',
          shortDescription:
            'محمية وطنية على بعد ساعة من المدينة: أشجار تنوب تحت الثلج وقمم صخرية وهدوء الوادي الشتوي.',
          accentColor: '#0E7490',
          programTitle: 'برنامج الجولة: محمية ألا-أرتشا الوطنية',
          programDuration: 'مسار ليوم واحد',
          programItinerary: [
            {
              day: 'الصباح',
              plan: 'الانطلاق من بيشكيك إلى محمية ألا-أرتشا — حوالي 40 كم، نحو ساعة.',
            },
            {
              day: 'النهار',
              plan: 'نزهة على درب مثلج بمحاذاة النهر وتصوير بين أشجار التنوب وشاي ساخن مع إطلالة جبلية.',
            },
            {
              day: 'المساء',
              plan: 'العودة إلى بيشكيك وعشاء في مطعم حلال.',
            },
          ],
        },
        {
          id: 'chunkurchak',
          image: 'src/assets/images/winter_chunkurchak.jpg',
          title: 'تشونكورتشاك',
          subtitle: 'منتجع تزلج · مصاعد · بالقرب من بيشكيك',
          shortDescription:
            'أقرب منتجع تزلج إلى العاصمة: منحدرات واسعة للمبتدئين ومصاعد وإطلالة على القمم المثلجة.',
          accentColor: '#1D4ED8',
          programTitle: 'برنامج الجولة: التزلج في تشونكورتشاك',
          programDuration: 'مسار ليوم واحد',
          programItinerary: [
            {
              day: 'الصباح',
              plan: 'الانطلاق من بيشكيك إلى وادي تشونكورتشاك — حوالي ساعة.',
            },
            {
              day: 'النهار',
              plan: 'استئجار معدات التزلج والتزلج على الألواح، درس مع مدرب للمبتدئين، وتزلج بالإطارات للأطفال.',
            },
            {
              day: 'المساء',
              plan: 'غداء في مقهى بإطلالة جبلية والعودة إلى بيشكيك.',
            },
          ],
        },
        {
          id: 'karakol',
          image: 'src/assets/images/winter_karakol.jpg',
          title: 'كاراكول',
          subtitle: 'منتجع تزلج · إطلالة على إيسيك-كول · ينابيع حارة',
          shortDescription:
            'أشهر منتجع تزلج في البلاد: مسارات بين أشجار التنوب تطل على إيسيك-كول وينابيع دافئة بعد التزلج.',
          accentColor: '#334155',
          programTitle: 'برنامج الجولة: كاراكول والينابيع الحارة',
          programDuration: 'مسار لمدة 3 أيام (يمكن تمديده إلى 5–7 أيام)',
          programItinerary: [
            {
              day: 'اليوم 1',
              plan: 'الانتقال من بيشكيك إلى كاراكول على طول شاطئ إيسيك-كول وتسجيل الدخول في الفندق.',
            },
            {
              day: 'اليوم 2',
              plan: 'قاعدة كاراكول للتزلج: المصاعد والمسارات بين أشجار التنوب وإطلالة على إيسيك-كول.',
            },
            {
              day: 'اليوم 3',
              plan: 'الاسترخاء في ينابيع آك-سو الحارة وسط الثلوج والعودة إلى بيشكيك.',
            },
          ],
        },
      ],
    },
    winter: {
      kicker: 'موسم الشتاء في قيرغيزستان',
      heading: 'رحلات الشتاء',
      subheading:
        'جبال مكسوّة بالثلوج، تزلّج بين غابات التنوب، وينابيع حارة في الهواء الطلق. برامج شتوية خاصة للعائلات مع طعام حلال ومرشدين يتحدثون العربية.',
      seasonLabel: 'الموسم',
      seasonValue: 'ديسمبر – مارس',
      cta: 'اسأل عن البرنامج والسعر',
      whatsappMessage: 'السلام عليكم، Nahr Travel! أرغب في معرفة تفاصيل رحلة الشتاء:',
      note: 'نُعدّ مدة الرحلة والبرنامج حسب رغبتكم وعدد أفراد العائلة.',
      items: [
        {
          id: 'karakol-ski',
          icon: 'ski',
          title: 'التزلّج في كاراكول',
          location: 'منتجع كاراكول للتزلّج · جبال تيان شان',
          description:
            'أشهر منتجع للتزلّج في قيرغيزستان: منحدرات بين غابات التنوب وثلج ناعم ومناظر على جبال تيان شان.',
          highlights: [
            'منحدرات للمبتدئين والمحترفين',
            'دروس مع مدرّب للكبار والأطفال',
            'تأجير المعدّات والملابس الشتوية',
          ],
        },
        {
          id: 'hot-springs',
          icon: 'springs',
          title: 'الينابيع الحارة بين الثلوج',
          location: 'آك-سو · منطقة إيسيك-كول',
          description:
            'استرخاء في المياه الحرارية الدافئة في الهواء الطلق وحولك الجبال المغطاة بالثلوج.',
          highlights: [
            'مسابح حرارية في الهواء الطلق',
            'إقامة دافئة ومريحة',
            'مناسبة لجميع أفراد العائلة',
          ],
        },
        {
          id: 'ala-archa-winter',
          icon: 'forest',
          title: 'آلا-أرتشا الشتوية',
          location: 'قرب بيشكيك · وادي آلا-أرتشا',
          description:
            'رحلة يومية من بيشكيك إلى وادٍ مغطّى بالثلوج: نزهات بين أشجار التنوب ولعب في الثلج للأطفال.',
          highlights: [
            'على بُعد نحو ساعة من بيشكيك',
            'نزهات سهلة في الثلج',
            'ركوب الزلاجات للأطفال',
          ],
        },
        {
          id: 'issyk-kul-winter',
          icon: 'lake',
          title: 'إيسيك-كول في الشتاء',
          location: 'شاطئ إيسيك-كول',
          description:
            'بحيرة جبلية لا تتجمّد في الشتاء، تحيط بها قمم ثلجية. هدوء ومنتجعات مع سبا ومناظر خلّابة.',
          highlights: [
            'مناظر القمم الثلجية فوق البحيرة',
            'منتجعات مع سبا ومسابح دافئة',
            'تصوير وجولات هادئة',
          ],
        },
      ],
    },
    packages: {
      tiers: {
        kicker: 'فئات الباقات الفندقية',
        heading: 'باقتان مصممتان لرحلتكم: 4 نجوم و 5 نجوم',
        subheading:
          'يمكنكم اختيار فئة الإقامة والخدمة التي تناسب عائلتكم — باقة 4 نجوم المريحة أو باقة 5 نجوم الفاخرة — لأي برنامج سياحي.',
        items: [
          {
            id: '4-star',
            kicker: 'فئة 4 نجوم',
            title: 'باقة 4 نجوم',
            subtitle: 'فنادق 4 نجوم مختارة بعناية وخدمة عائلية متكاملة ومريحة',
            features: [
              'فنادق ومنتجعات 4 نجوم حديثة ونظيفة في بيشكك وإيسيك كول',
              'سيارة عائلية حديثة ومكيفة (ميني فان أو دفع رباعي مريح) مع سائق خاص',
              'سائق ومرشد محلي خبير بالمسارات ويتحدث العربية أو الإنجليزية',
              'إفطار يومي في الفنادق وتنسيق كامل للمطاعم الحلال المعتمدة',
              'استقبال وتوديع في مطار مناس ودعم عبر واتساب',
            ],
            cta: 'اختر باقة 4 نجوم',
          },
          {
            id: '5-star',
            kicker: 'فئة 5 نجوم الفاخرة',
            title: 'باقة 5 نجوم',
            subtitle: 'أفخم فنادق ومنتجعات 5 نجوم، خصوصية تامة، وخدمة كونسيرج خاصة',
            features: [
              'أرقى فنادق 5 نجوم وأكواخ وفيلات شاطئية فاخرة مطلة على بحيرة إيسيك كول',
              'سيارات دفع رباعي حديثة فاخرة 4×4 (تويوتا لاندكروزر أو لكزس)',
              'مرشد سياحي خاص يتحدث العربية بطلاقة مرافق للعائلة طوال اليوم',
              'استقبال خاص وسريع في المطار مع ضيافة عربية ترحيبية عند الوصول',
              'مرونة مطلقة في الجدول اليومي شاملة تذاكر الفعاليات والجولات الخاصة',
            ],
            cta: 'اختر باقة 5 نجوم',
          },
        ],
      },
      kicker: 'جداول يومية قابلة للتخصيص',
      heading: 'برامجنا السياحية',
      subheading:
        'برامج مرنة مصممة للعائلات والأفراد شاملة المواصلات الخاصة، السكن الفاخر، والوجبات الحلال. تواصل معنا لتفصيل جدولك اليومي.',
      bookTourCta: 'طلب تفاصيل البرنامج',
      route: {
        cta: 'المسار على الخريطة',
        title: 'المسار والبرنامج يومًا بيوم',
        overview: 'نظرة عامة',
        daysLabel: 'أيام',
        placesLabel: 'أماكن',
        kmUnit: 'كم',
        kmLabel: 'كم على الطريق',
        mapLabel: 'خريطة',
        satelliteLabel: 'قمر صناعي',
        note: 'اختر يومًا لترى أماكنه على الخريطة. خطوط المسار والمسافات تقريبية.',
        closeLabel: 'إغلاق الخريطة',
      },
      items: [
        {
          id: 'program-winter-4d',
          durationBadge: '4 أيام · شتاء',
          title: 'البرنامج السياحي الشتوي — 4 أيام / 3 ليالٍ',
          subtitle: 'بيشكيك · ألا أرتشا · تشونغورچاك · وادي علم الدين',
          summary:
            'برنامج شتوي ممتع بين الجبال المغطاة بالثلوج والتزلج والتلفريك، مع جولة في العاصمة والتسوق.',
          itinerary: [
            { day: 'اليوم 1 · منتزه ألا أرتشا 🏔️', plan: 'الاستقبال من مطار مناس الدولي والتوجه إلى الفندق وتناول الإفطار. الانطلاق إلى منتزه ألا أرتشا الوطني والاستمتاع بالجبال المغطاة بالثلوج، جولة في المنتزه والتقاط الصور التذكارية، ركوب التلفريك ومشاهدة المنظر من فوق الجبل حسب توفر الخدمة. الغداء في أحد المطاعم، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 2 · تشونغورچاك – النهر البارد ❄️', plan: 'الإفطار في الفندق ثم التوجه إلى منطقة تشونغورچاك (النهر البارد). الاستمتاع بالمناظر الجبلية والثلوج والأنشطة الشتوية المتاحة، والتزلج على الجبل والتقاط الصور التذكارية. الغداء في مطعم جبلي، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 3 · وادي علم الدين 🌨️', plan: 'الإفطار في الفندق والانطلاق إلى وادي علم الدين. الاستمتاع بالطبيعة الجبلية والمناظر الشتوية وزيارة الأماكن الطبيعية الجميلة في الوادي حسب حالة الطريق، وزيارة منتجع ١٢ موقد. الغداء في مطعم جبلي ووقت ممتع وسط الطبيعة، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 4 · جولة في العاصمة والتسوق 🛍️', plan: 'الإفطار في الفندق. زيارة ساحة ألا توو ووسط العاصمة بيشكيك والمعالم التاريخية والثقافية، ثم الأسواق والمراكز التجارية ووقت حر للتسوق وشراء الهدايا. الغداء، ثم التوجه إلى مطار مناس الدولي للمغادرة.' },
          ],
        },
        {
          id: 'program-winter-5d',
          durationBadge: '5 أيام · شتاء',
          title: 'البرنامج السياحي الشتوي — 5 أيام / 4 ليالٍ',
          subtitle: 'بيشكيك · ألا أرتشا · تشونغورچاك · وادي علم الدين · وادي قشق سوو',
          summary:
            'خمسة أيام بين الجبال المغطاة بالثلوج: التلفريك والتزلج والأنشطة الشتوية في أجمل الوديان القريبة من بيشكيك، مع جولة في العاصمة والتسوق.',
          itinerary: [
            { day: 'اليوم 1 · منتزه ألا أرتشا 🏔️', plan: 'الاستقبال من مطار مناس الدولي والتوجه إلى الفندق وتناول الإفطار. الانطلاق إلى منتزه ألا أرتشا الوطني والاستمتاع بالجبال المغطاة بالثلوج، جولة في المنتزه والتقاط الصور التذكارية، وركوب التلفريك ومشاهدة المناظر الجبلية من الأعلى حسب توفر الخدمة. الغداء في أحد المطاعم، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 2 · تشونغورچاك – النهر البارد ❄️', plan: 'الإفطار في الفندق ثم التوجه إلى منطقة تشونغورچاك (النهر البارد). الاستمتاع بالمناظر الجبلية والثلوج والأنشطة الشتوية المتاحة، وتجربة التزلج على الثلوج من الجبل والتقاط الصور التذكارية. الغداء في مطعم جبلي، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 3 · وادي علم الدين 🌨️', plan: 'الإفطار في الفندق والانطلاق إلى وادي علم الدين. الاستمتاع بالطبيعة الجبلية والمناظر الشتوية وزيارة أجمل المناطق الطبيعية في الوادي حسب حالة الطريق، وزيارة منتجع 12 موقد. الغداء في مطعم جبلي ووقت ممتع وسط الطبيعة، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 4 · وادي قشق سوو 🏔️', plan: 'الإفطار في الفندق والانطلاق إلى وادي قشق سوو. الاستمتاع بالجبال المغطاة بالثلوج ووقت ممتع وسط الطبيعة الشتوية، وممارسة الأنشطة الشتوية المتاحة حسب الطقس والتقاط الصور التذكارية. الغداء في مطعم جبلي، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 5 · جولة في العاصمة والتسوق 🛍️', plan: 'الإفطار في الفندق. زيارة ساحة ألا توو وجولة في وسط العاصمة بيشكيك والمعالم التاريخية والثقافية، ثم الأسواق والمراكز التجارية ووقت حر للتسوق وشراء الهدايا التذكارية. الغداء، ثم التوجه إلى مطار مناس الدولي للمغادرة.' },
          ],
        },
        {
          id: 'program-winter-6d',
          durationBadge: '6 أيام · شتاء',
          title: 'البرنامج السياحي الشتوي — 6 أيام / 5 ليالٍ',
          subtitle: 'بيشكيك · ألا أرتشا · تشونغورچاك · وادي علم الدين · وادي قشق سوو · برج بورانا',
          summary:
            'ستة أيام بين الجبال المغطاة بالثلوج: التلفريك والتزلج والأنشطة الشتوية في أجمل الوديان القريبة من بيشكيك، مع جولة في العاصمة والتسوق.',
          itinerary: [
            { day: 'اليوم 1 · منتزه ألا أرتشا 🏔️', plan: 'الاستقبال من مطار مناس الدولي والتوجه إلى الفندق وتناول الإفطار. الانطلاق إلى منتزه ألا أرتشا الوطني والاستمتاع بالجبال المغطاة بالثلوج، جولة في المنتزه والتقاط الصور التذكارية، وركوب التلفريك ومشاهدة المناظر الجبلية من الأعلى حسب توفر الخدمة. الغداء في أحد المطاعم، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 2 · تشونغورچاك – النهر البارد ❄️', plan: 'الإفطار في الفندق ثم التوجه إلى منطقة تشونغورچاك (النهر البارد). الاستمتاع بالمناظر الجبلية والثلوج والأنشطة الشتوية المتاحة، وتجربة التزلج على الثلوج من الجبل والتقاط الصور التذكارية. الغداء في مطعم جبلي، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 3 · وادي علم الدين 🌨️', plan: 'الإفطار في الفندق والانطلاق إلى وادي علم الدين. الاستمتاع بالطبيعة الجبلية والمناظر الشتوية وزيارة أجمل المناطق الطبيعية في الوادي حسب حالة الطريق، وزيارة منتجع 12 موقد. الغداء في مطعم جبلي ووقت ممتع وسط الطبيعة، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 4 · وادي قشق سوو 🏔️', plan: 'الإفطار في الفندق والانطلاق إلى وادي قشق سوو. الاستمتاع بالجبال المغطاة بالثلوج ووقت ممتع وسط الطبيعة الشتوية، وممارسة الأنشطة الشتوية المتاحة حسب الطقس والتقاط الصور التذكارية. الغداء في مطعم جبلي، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 5 · برج بورانا ومنتجع غاوي 🕌', plan: 'الإفطار في الفندق والانطلاق إلى منطقة توكموك. زيارة برج بورانا التاريخي والتعرف على تاريخ الحضارة القديمة والتقاط الصور التذكارية، ثم التوجه إلى منتجع غاوي والاستمتاع بالأجواء الشتوية والمناظر الطبيعية. الغداء في المنتجع ووقت ممتع مع الأنشطة المتاحة، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 6 · جولة في العاصمة والتسوق 🛍️', plan: 'الإفطار في الفندق. زيارة ساحة ألا توو وجولة في وسط العاصمة بيشكيك والمعالم التاريخية والثقافية، ثم الأسواق والمراكز التجارية ووقت حر للتسوق وشراء الهدايا التذكارية. الغداء، ثم التوجه إلى مطار مناس الدولي للمغادرة.' },
          ],
        },
        {
          id: 'program-winter-7d',
          durationBadge: '7 أيام · شتاء',
          title: 'البرنامج السياحي الشتوي — 7 أيام / 6 ليالٍ',
          subtitle: 'بيشكيك · ألا أرتشا · تشونكورچاك · إيسيك كول · كاراكول · جيتي أوغوز',
          summary:
            'رحلة شتوية كبيرة من جبال بيشكيك إلى كاراكول عبر بحيرة إيسيك كول: وادي جيتي أوغوز والتلفريك والتزلج، مع جولة في العاصمة والتسوق.',
          itinerary: [
            { day: 'اليوم 1 · منتزه ألا أرتشا 🏔️', plan: 'الاستقبال من مطار ماناس الدولي والتوجه إلى الفندق وتسجيل الدخول، ثم الإفطار والراحة. الانطلاق إلى منتزه ألا أرتشا الوطني والاستمتاع بالمناظر الجبلية والثلوج والتقاط الصور التذكارية. العودة إلى العاصمة، العشاء والمبيت في الفندق.' },
            { day: 'اليوم 2 · منتجع تشونكورچاك ❄️', plan: 'الإفطار في الفندق والتوجه إلى منتجع تشونكورچاك. الاستمتاع بالطبيعة الشتوية والمناظر الجبلية وممارسة الأنشطة الشتوية المتاحة حسب الطقس والتشغيل. الغداء في أحد المطاعم الجبلية، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 3 · التوجه إلى كاراكول 🚗', plan: 'الإفطار وتسجيل الخروج من الفندق، ثم الانطلاق باتجاه مدينة كاراكول عبر بحيرة إيسيك كول والاستمتاع بالمناظر الطبيعية على الطريق، مع التوقف لالتقاط الصور والاستراحة وتناول الغداء. الوصول إلى كاراكول وتسجيل الدخول في الفندق، العشاء والمبيت في كاراكول.' },
            { day: 'اليوم 4 · وادي جيتي أوغوز – الثيران السبعة ❤️', plan: 'الإفطار في الفندق والتوجه إلى وادي جيتي أوغوز الشهير. مشاهدة التكوينات الصخرية المعروفة باسم الثيران السبعة والقلب المكسور، والاستمتاع بالمناظر الجبلية والثلوج والتقاط الصور. الغداء، ثم العودة إلى كاراكول للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 5 · التزلج والتلفريك في كاراكول 🎿', plan: 'الإفطار في الفندق والتوجه إلى منتجع كابريز للتزلج في كاراكول. الاستمتاع بالتلفريك ومشاهدة الجبال المغطاة بالثلوج، وتجربة الأنشطة الشتوية والتزلج حسب الظروف ومستوى المشاركين. الغداء في المنتجع، ثم العودة إلى الفندق للعشاء والمبيت في كاراكول.' },
            { day: 'اليوم 6 · العودة إلى العاصمة بيشكيك', plan: 'الإفطار في الفندق وتسجيل الخروج والانطلاق باتجاه بيشكيك، والاستمتاع بالمناظر الطبيعية على الطريق مع التوقف للغداء والاستراحة. الوصول إلى بيشكيك وتسجيل الدخول في الفندق، وقت حر للراحة والمبيت في الفندق.' },
            { day: 'اليوم 7 · جولة المدينة والتسوق 🛍️', plan: 'الإفطار في الفندق. جولة في وسط العاصمة بيشكيك وزيارة ساحة ألا تو التاريخية وأبرز المعالم والأماكن الثقافية، ثم الأسواق والمراكز التجارية للتسوق وشراء الهدايا. التوجه إلى مطار ماناس الدولي للمغادرة.' },
          ],
          included: [
            'الاستقبال والتوديع من وإلى المطار',
            'الإقامة الفندقية',
            'المواصلات الخاصة طوال الرحلة',
            'الوقود وخدمات السائق',
            'الجولات السياحية المذكورة في البرنامج',
            'المساعدة في تنظيم الأنشطة الشتوية',
          ],
        },
        {
          id: 'program-winter-8d',
          durationBadge: '8 أيام · شتاء',
          title: 'البرنامج السياحي الشتوي — 8 أيام / 7 ليالٍ',
          subtitle: 'بيشكيك · ألا أرتشا · تشونكورچاك · إيسيك كول · كاراكول · جيتي أوغوز · جيرغالان',
          summary:
            'أكبر رحلة شتوية من جبال بيشكيك إلى كاراكول عبر بحيرة إيسيك كول: وادي جيتي أوغوز والتزلج في منتجعي كابريز وآلا توو – جيرغالان، مع جولة في العاصمة والتسوق.',
          itinerary: [
            { day: 'اليوم 1 · منتزه ألا أرتشا 🏔️', plan: 'الاستقبال من مطار ماناس الدولي والتوجه إلى الفندق وتسجيل الدخول، ثم الإفطار والراحة. الانطلاق إلى منتزه ألا أرتشا الوطني والاستمتاع بالمناظر الجبلية والثلوج والتقاط الصور التذكارية. العودة إلى العاصمة، العشاء والمبيت في الفندق.' },
            { day: 'اليوم 2 · منتجع تشونكورچاك ❄️', plan: 'الإفطار في الفندق والتوجه إلى منتجع تشونكورچاك. الاستمتاع بالطبيعة الشتوية والمناظر الجبلية وممارسة الأنشطة الشتوية المتاحة حسب الطقس والتشغيل. الغداء في أحد المطاعم الجبلية، ثم العودة إلى بيشكيك للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 3 · التوجه إلى كاراكول 🚗', plan: 'الإفطار وتسجيل الخروج من الفندق، ثم الانطلاق باتجاه مدينة كاراكول عبر بحيرة إيسيك كول والاستمتاع بالمناظر الطبيعية على الطريق، مع التوقف لالتقاط الصور والاستراحة وتناول الغداء. الوصول إلى كاراكول وتسجيل الدخول في الفندق، العشاء والمبيت في كاراكول.' },
            { day: 'اليوم 4 · وادي جيتي أوغوز – الثيران السبعة ❤️', plan: 'الإفطار في الفندق والتوجه إلى وادي جيتي أوغوز الشهير. مشاهدة التكوينات الصخرية المعروفة باسم الثيران السبعة والقلب المكسور، والاستمتاع بالمناظر الجبلية والثلوج والتقاط الصور. الغداء، ثم العودة إلى كاراكول للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 5 · التزلج والتلفريك في كاراكول 🎿', plan: 'الإفطار في الفندق والتوجه إلى منتجع كابريز للتزلج في كاراكول. الاستمتاع بالتلفريك ومشاهدة الجبال المغطاة بالثلوج، وتجربة الأنشطة الشتوية والتزلج حسب الظروف ومستوى المشاركين. الغداء في المنتجع، ثم العودة إلى الفندق للعشاء والمبيت في كاراكول.' },
            { day: 'اليوم 6 · منتجع آلا توو – جيرغالان 🏔️', plan: 'الإفطار في الفندق والانطلاق إلى منتجع آلا توو الجديد في منطقة جيرغالان. الاستمتاع بالمناظر الجبلية والثلوج وتجربة التلفريك والتزلج والأنشطة الشتوية المتاحة. الغداء في المنطقة، ثم العودة إلى كاراكول للعشاء والمبيت في الفندق.' },
            { day: 'اليوم 7 · العودة إلى العاصمة بيشكيك', plan: 'الإفطار في الفندق وتسجيل الخروج والانطلاق باتجاه بيشكيك، والاستمتاع بالمناظر الطبيعية على الطريق مع التوقف للغداء والاستراحة. الوصول إلى بيشكيك وتسجيل الدخول في الفندق، وقت حر للراحة والمبيت في الفندق.' },
            { day: 'اليوم 8 · جولة المدينة والتسوق 🛍️', plan: 'الإفطار في الفندق. جولة في وسط العاصمة بيشكيك وزيارة ساحة ألا تو التاريخية وأبرز المعالم والأماكن الثقافية، ثم الأسواق والمراكز التجارية للتسوق وشراء الهدايا. التوجه إلى مطار ماناس الدولي للمغادرة.' },
          ],
          included: [
            'الاستقبال والتوديع من وإلى المطار',
            'الإقامة الفندقية',
            'المواصلات الخاصة طوال الرحلة',
            'الوقود وخدمات السائق',
            'الجولات السياحية المذكورة في البرنامج',
            'المساعدة في تنظيم الأنشطة الشتوية',
          ],
          stays: [
            'بيشكيك: ليلتان في بداية الرحلة',
            'كاراكول: 4 ليالٍ',
            'بيشكيك: ليلة واحدة قبل المغادرة',
          ],
        },
      ],
    },
    whyUs: {
      kicker: 'معايير النهر للسياحة',
      heading: 'ضيافة عربية أصيلة في قلب آسيا الوسطى',
      subheading:
        'نفهم تطلعات العائلة الخليجية والمسافر الدولي: الخصوصية، الأمان، الطعام الحلال الموثوق، والالتزام الدقيق بالمواعيد.',
      emeraldPanelTitle: 'مكتبنا في قلب بيشكك يرافقكم خطوة بخطوة',
      emeraldPanelBody:
        'من لحظة هبوط طائرتكم في مطار مناس الدولي وحتى المغادرة، يتولى فريقنا الميداني في قيرغيزستان كافة الترتيبات دون وسطاء، لنضمن لكم رحلة سلسة وخالية من أي مفاجآت.',
      emeraldPanelStat: '+1,200',
      emeraldPanelStatLabel: 'عائلة من دول الخليج والعالم سافرت معنا منذ 2019',
      pillars: [
        {
          num: '01.',
          title: 'بيئة حلال 100% ومراعاة الخصوصية',
          description:
            'نختار بعناية الفنادق والمنتجعات والمطاعم التي تلتزم تماماً بالمعايير الإسلامية والخصوصية العائلية في الإقامة والجولات.',
        },
        {
          num: '02.',
          title: 'سائقون ومرشدون يتحدثون العربية',
          description:
            'طاقمنا المحلي يتقن اللغة العربية والإنجليزية والروسية، ويعرف أدق الطرق الجبلية والوجهات العائلية الهادئة.',
        },
        {
          num: '03.',
          title: 'أسطول دفع رباعي مهيأ للجبال',
          description:
            'سيارات حديثة ومكيفة بمقاعد عائلية مريحة تخضع لصيانة دورية شاملة قبل كل رحلة عبر الممرات الجبلية.',
        },
        {
          num: '04.',
          title: 'برامج مرنة دون رسوم خفية',
          description:
            'أسعار واضحة تشمل السكن والمواصلات الخاصة والإفطار والاستقبال، مع إمكانية تعديل المسار اليومي بكل سهولة.',
        },
      ],
      testimonialsHeading: 'تجارب مسافرين وثقوا في النهر للسياحة',
      testimonials: [],
      reviews: {
        emptyTitle: 'لا توجد تقييمات بعد — كن أول من يشاركنا تجربته!',
        emptyBody:
          'هل سافرت مع النهر للسياحة؟ شاركنا تجربتك، فرأيك يساعد العائلات الأخرى على اختيار رحلتها.',
        formTitle: 'أضف تقييمك',
        nameLabel: 'الاسم',
        namePlaceholder: 'مثال: أحمد',
        originLabel: 'من أين أنت؟ (اختياري)',
        originPlaceholder: 'مثال: دبي، الإمارات',
        ratingLabel: 'التقييم',
        textLabel: 'تقييمك',
        textPlaceholder: 'ما الذي أعجبك في الرحلة؟',
        submitCta: 'إرسال التقييم',
        whatsappIntro: 'مرحباً النهر للسياحة، أود إضافة تقييم للموقع:',
        errorRequired: 'يرجى إدخال الاسم والتقييم ونص المراجعة.',
        successTitle: 'خطوة أخيرة: أرسل تقييمك عبر واتساب',
        successBody:
          'جهّزنا رسالة بتقييمك في واتساب. اضغط «إرسال» في واتساب، وسيظهر تقييمك على الموقع بعد المراجعة. شكراً لك!',
        anotherCta: 'إضافة تقييم آخر',
      },
    },
    contact: {
      kicker: 'صمم رحلتك الآن',
      heading: 'دعنا نخطط لرحلتك القادمة إلى قيرغيزستان',
      subheading:
        'أرسل لنا تفاصيل رحلتك وسيتواصل معك مستشار السفر لدينا خلال ساعتين بخطة مقترحة وسعر واضح.',
      phoneLabel: 'الهاتف والواتساب المباشر',
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'مثال: عبد الله السبيعي',
        contactLabel: 'رقم الواتساب أو البريد الإلكتروني',
        contactPlaceholder: '+966 5X XXX XXXX',
        travelersLabel: 'عدد المسافرين',
        adultsLabel: 'عدد البالغين',
        childrenLabel: 'عدد الأطفال',
        arrivalDateLabel: 'تاريخ الوصول',
        departureDateLabel: 'تاريخ المغادرة',
        nightsLabel: 'ليالٍ',
        calendarDoneLabel: 'تم',
        packageLabel: 'باقة الرحلة',
        packageOptions: [
          { id: '4-star', label: '4 نجوم' },
          { id: '5-star', label: '5 نجوم' },
        ],
        selectionLabel: 'نوع الجولة',
        tourTypeOptions: [
          { id: 'family', label: 'رحلة عائلية' },
          { id: 'private', label: 'جولة خاصة' },
        ],
        notesLabel: 'ملاحظات إضافية (اختياري)',
        notesPlaceholder: 'أخبرنا عن عدد الأطفال، نوع الإقامة المفضلة، أو أي طلب خاص...',
        submitCta: 'إرسال طلب الحجز',
        errorRequired: 'يرجى إدخال الاسم الكامل وتحديد وسيلة التواصل.',
        errorContact: 'يرجى إدخال رقم واتساب أو بريد إلكتروني صحيح.',
        errorDates: 'يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.',
        successTitle: 'خطوة أخيرة: أرسل الطلب عبر واتساب',
        successBody:
          'جهّزنا رسالة بتفاصيل طلبك في واتساب. اضغط «إرسال» في واتساب ليصل الطلب إلى مستشار السفر، وسنرد عليك قريباً.',
        resetCta: 'إرسال طلب آخر',
        whatsappIntro: 'مرحباً النهر للسياحة، أرغب في حجز رحلة:',
        openWhatsAppCta: 'فتح واتساب',
      },
    },
    modal: {
      title: 'حجز واستشارة سياحية خاصة',
      subtitle: 'املأ البيانات التالية وسنعد لك عرضاً مفصلاً يناسب عائلتك.',
      closeLabel: 'إغلاق نافذة الحجز',
    },
    footer: {
      tagline: 'شريككم الموثوق للسياحة الفاخرة والعائلية في جبال وبحيرات قيرغيزستان.',
      quickLinksTitle: 'روابط سريعة',
      contactTitle: 'معلومات التواصل',
      rights: '© 2026 Nahr Travel | النهر للسياحة. جميع الحقوق محفوظة.',
    },
  },
  en: {
    dir: 'ltr',
    brand: 'Nahr Travel | النهر للسياحة',
    nav: {
      home: 'Home',
      destinations: 'Destinations',
      winter: 'Winter Tours',
      packages: 'Packages',
      whyUs: 'Why Us',
      contact: 'Contact',
      bookNow: 'Book Now',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'Bishkek · Issyk-Kul · Tien Shan Mountains',
      headline: 'Experience Kyrgyzstan’s Alpine Serenity in Tailored Luxury',
      subheadline:
        'Private, halal-friendly journeys crafted for Gulf families and discerning international travelers—featuring luxury 4×4 SUVs, boutique mountain resorts, and Arabic, English & Russian-speaking guides.',
      exploreCta: 'Explore Tours',
      whatsappCta: 'WhatsApp Us',
      whatsappMessage:
        'Hello Nahr Travel, I would like to inquire about luxury tours in Kyrgyzstan.',
      winterBadge: 'Winter season 2026/27 · Winter tours',
      metrics: [
        { value: '100%', label: 'Certified Halal Dining' },
        { value: '4×4', label: 'Private Mountain Fleet' },
      ],
    },
    destinations: {
      kicker: 'Winter season 2026/27',
      heading: 'Top Destinations',
      subheading:
        'Spin the 3D orbit of four winter destinations in Kyrgyzstan and open the itinerary that fits your journey.',
      planCta: 'Tour Details & Book',
      prevLabel: 'Previous destination',
      nextLabel: 'Next destination',
      dotsLabel: 'Destination slide selector',
      modalProgramLabel: 'Featured Tour Itinerary',
      modalBookingLabel: 'Quick Reservation Request',
      modalCloseLabel: 'Close tour details dialog',
      selectedDestinationPrefix: 'Selected destination',
      items: [
        {
          id: 'bishkek',
          image: 'src/assets/images/winter_bishkek.jpg',
          title: 'Bishkek in Winter',
          subtitle: 'Ala-Too Square · Holiday lights · Osh Bazaar',
          shortDescription:
            'A snowy capital at the foot of the mountains: festive Ala-Too Square, cosy halal restaurants and an oriental bazaar.',
          accentColor: '#123E63',
          programTitle: 'Itinerary: Bishkek in Winter',
          programDuration: '2-day route (easy to combine with the mountains)',
          programItinerary: [
            {
              day: 'Day 1',
              plan: 'Meet at Manas Airport, hotel check-in and an evening walk around the festive Ala-Too Square.',
            },
            {
              day: 'Day 2',
              plan: 'City tour: Panfilov Park, Osh Bazaar with dried fruit and spices, and dinner with national cuisine.',
            },
          ],
        },
        {
          id: 'ala-archa',
          image: 'src/assets/images/winter_ala_archa.jpg',
          title: 'Ala-Archa in Winter',
          subtitle: 'Snowy spruces · Glacier river · 40 km from Bishkek',
          shortDescription:
            'A national park an hour from the city: Tian Shan spruces under snow, rocky peaks and the quiet of a winter gorge.',
          accentColor: '#0E7490',
          programTitle: 'Itinerary: Ala-Archa National Park',
          programDuration: '1-day route',
          programItinerary: [
            {
              day: 'Morning',
              plan: 'Drive from Bishkek to Ala-Archa National Park — about 40 km, roughly 1 hour.',
            },
            {
              day: 'Afternoon',
              plan: 'Walk a snowy trail along the river, photos among the spruces and hot tea with a mountain view.',
            },
            {
              day: 'Evening',
              plan: 'Return to Bishkek and dinner at a halal restaurant.',
            },
          ],
        },
        {
          id: 'chunkurchak',
          image: 'src/assets/images/winter_chunkurchak.jpg',
          title: 'Chunkurchak',
          subtitle: 'Ski resort · Chairlifts · Close to Bishkek',
          shortDescription:
            'The closest ski resort to the capital: wide beginner slopes, chairlifts and a panorama of snowy peaks.',
          accentColor: '#1D4ED8',
          programTitle: 'Itinerary: Skiing in Chunkurchak',
          programDuration: '1-day route',
          programItinerary: [
            {
              day: 'Morning',
              plan: 'Drive from Bishkek to the Chunkurchak gorge — about 1 hour.',
            },
            {
              day: 'Afternoon',
              plan: 'Ski and snowboard rental, a lesson with an instructor for beginners, tubing for kids.',
            },
            {
              day: 'Evening',
              plan: 'Lunch at a café with a mountain view and return to Bishkek.',
            },
          ],
        },
        {
          id: 'karakol',
          image: 'src/assets/images/winter_karakol.jpg',
          title: 'Karakol',
          subtitle: 'Ski resort · Issyk-Kul views · Hot springs',
          shortDescription:
            'The country’s main ski resort: runs among spruces overlooking Issyk-Kul, and warm springs after skiing.',
          accentColor: '#334155',
          programTitle: 'Itinerary: Karakol and hot springs',
          programDuration: '3-day route (extendable to 5–7 days)',
          programItinerary: [
            {
              day: 'Day 1',
              plan: 'Drive from Bishkek to Karakol along the shore of Issyk-Kul and hotel check-in.',
            },
            {
              day: 'Day 2',
              plan: 'Karakol ski base: chairlifts, runs among spruces and views of Issyk-Kul.',
            },
            {
              day: 'Day 3',
              plan: 'Relax in the Ak-Suu hot springs surrounded by snow and return to Bishkek.',
            },
          ],
        },
      ],
    },
    winter: {
      kicker: 'Winter season in Kyrgyzstan',
      heading: 'Winter Tours',
      subheading:
        'Snow-covered mountains, skiing among spruce forests and open-air hot springs. Private winter programs for families with halal dining and Arabic-speaking guides.',
      seasonLabel: 'Season',
      seasonValue: 'December – March',
      cta: 'Ask about program & price',
      whatsappMessage: 'Hello, Nahr Travel! I would like details about the winter tour:',
      note: 'We tailor the length and program of each trip to your wishes and family size.',
      items: [
        {
          id: 'karakol-ski',
          icon: 'ski',
          title: 'Skiing in Karakol',
          location: 'Karakol Ski Resort · Tian Shan',
          description:
            "Kyrgyzstan's best-known ski resort: slopes through spruce forest, soft powder and views over the Tian Shan peaks.",
          highlights: [
            'Slopes for beginners and experienced skiers',
            'Lessons with an instructor for adults and kids',
            'Equipment and winter clothing rental',
          ],
        },
        {
          id: 'hot-springs',
          icon: 'springs',
          title: 'Hot Springs in the Snow',
          location: 'Ak-Suu · Issyk-Kul region',
          description:
            'Relax in warm open-air thermal pools surrounded by snow-covered mountains.',
          highlights: [
            'Open-air thermal pools',
            'Warm, comfortable stays',
            'Suitable for the whole family',
          ],
        },
        {
          id: 'ala-archa-winter',
          icon: 'forest',
          title: 'Winter Ala-Archa',
          location: 'Near Bishkek · Ala-Archa gorge',
          description:
            'A day trip from Bishkek to a snowy gorge: walks among spruce trees and snow play for the kids.',
          highlights: [
            'About an hour from Bishkek',
            'Easy walks in the snow',
            'Sledding for children',
          ],
        },
        {
          id: 'issyk-kul-winter',
          icon: 'lake',
          title: 'Issyk-Kul in Winter',
          location: 'Issyk-Kul shore',
          description:
            'A mountain lake that does not freeze in winter, framed by snowy peaks. Quiet resorts with spa and stunning views.',
          highlights: [
            'Snowy peaks above the lake',
            'Resorts with spa and warm pools',
            'Photo walks and calm excursions',
          ],
        },
      ],
    },
    packages: {
      tiers: {
        kicker: 'Tour Package Tiers',
        heading: 'Two Tour Packages: 4-Star & 5-Star',
        subheading:
          'Pair any Kyrgyzstan itinerary with our vetted 4-Star comfort hotels or flagship 5-Star luxury resorts.',
        items: [
          {
            id: '4-star',
            kicker: '4-Star Collection',
            title: '4-Star Package',
            subtitle: 'Handpicked 4-star hotels, comfortable private vehicles, and seamless logistics',
            features: [
              'Carefully selected 4-star family hotels and clean alpine stays in Bishkek & Issyk-Kul',
              'Modern air-conditioned family minivan or comfortable SUV with private driver',
              'Experienced local driver-guide speaking Arabic or English',
              'Daily hotel breakfast and curated certified halal restaurant stops',
              'Manas Airport arrival & departure transfers with WhatsApp support',
            ],
            cta: 'Select 4-Star Package',
          },
          {
            id: '5-star',
            kicker: '5-Star Luxury Collection',
            title: '5-Star Package',
            subtitle: 'Premier 5-star hotels, flagship 4×4 SUVs, and white-glove concierge care',
            features: [
              'Premier 5-star hotels, private Issyk-Kul lakefront villas, and boutique chalets',
              'Flagship luxury 4×4 SUVs (Toyota Land Cruiser or Lexus series)',
              'Dedicated fluent Arabic-speaking private guide and chauffeur all day',
              'Priority airport meet & greet fast-track with warm Arabian hospitality',
              'Full schedule flexibility including private excursions and activity passes',
            ],
            cta: 'Select 5-Star Package',
          },
        ],
      },
      kicker: 'Tailored Day-by-Day Routes',
      heading: 'Tour Programs',
      subheading:
        'Flexible private and family itineraries including dedicated 4×4 transport, luxury accommodation, and halal dining. Contact us for a bespoke day-by-day plan.',
      bookTourCta: 'Request Program Details',
      route: {
        cta: 'Route on the map',
        title: 'Route & day-by-day program',
        overview: 'Overview',
        daysLabel: 'days',
        placesLabel: 'places',
        kmUnit: 'km',
        kmLabel: 'km on the road',
        mapLabel: 'Map',
        satelliteLabel: 'Satellite',
        note: 'Pick a day to see its places on the map. Route lines and distances are approximate.',
        closeLabel: 'Close map',
      },
      items: [
        {
          id: 'program-winter-4d',
          durationBadge: '4 days · Winter',
          title: 'Winter Program — 4 days / 3 nights',
          subtitle: 'Bishkek · Ala-Archa · Chunkurchak · Alamedin Gorge',
          summary:
            'A winter getaway among snow-covered mountains with skiing and a cable car ride, plus a capital city tour and shopping.',
          itinerary: [
            { day: 'Day 1 · Ala-Archa National Park 🏔️', plan: 'Meet at Manas International Airport, transfer to the hotel and breakfast. Drive to Ala-Archa National Park to enjoy the snow-covered mountains, walk around the park and take photos, then ride the cable car for the view from the mountain (subject to availability). Lunch at a restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 2 · Chunkurchak — the Cold River ❄️', plan: 'Breakfast at the hotel, then drive to Chunkurchak (the “Cold River”). Enjoy the mountain scenery, snow and winter activities, ski down the mountain and take photos in nature. Lunch at a mountain restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 3 · Alamedin Gorge 🌨️', plan: 'Breakfast at the hotel and drive to the Alamedin Gorge. Enjoy the winter mountain landscapes and visit the most beautiful spots of the gorge (depending on road conditions), including the “12 Hearths” resort. Lunch at a mountain restaurant and free time in nature, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 4 · City tour and shopping 🛍️', plan: 'Breakfast at the hotel. Visit Ala-Too Square, central Bishkek and its historical and cultural sights, then markets and shopping malls with free time for shopping and gifts. Lunch, then transfer to Manas International Airport for departure.' },
          ],
        },
        {
          id: 'program-winter-5d',
          durationBadge: '5 days · Winter',
          title: 'Winter Program — 5 days / 4 nights',
          subtitle: 'Bishkek · Ala-Archa · Chunkurchak · Alamedin Gorge · Kashka-Suu',
          summary:
            'Five days among snow-covered mountains: a cable car, skiing and winter activities in the most beautiful gorges near Bishkek, plus a city tour and shopping.',
          itinerary: [
            { day: 'Day 1 · Ala-Archa National Park 🏔️', plan: 'Meet at Manas International Airport, transfer to the hotel and breakfast. Drive to Ala-Archa National Park to enjoy the snow-covered mountains, walk around the park and take photos, and ride the cable car for mountain views from above (subject to availability). Lunch at a restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 2 · Chunkurchak — the Cold River ❄️', plan: 'Breakfast at the hotel, then drive to Chunkurchak (the “Cold River”). Enjoy the mountain scenery, snow and winter activities, try skiing down the mountain and take photos in nature. Lunch at a mountain restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 3 · Alamedin Gorge 🌨️', plan: 'Breakfast at the hotel and drive to the Alamedin Gorge. Enjoy the winter mountain landscapes and visit the most beautiful spots of the gorge (depending on road conditions), including the “12 Hearths” resort. Lunch at a mountain restaurant and free time in nature, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 4 · Kashka-Suu Gorge 🏔️', plan: 'Breakfast at the hotel and drive to the Kashka-Suu Gorge. Enjoy the snow-covered mountains and winter nature, take part in the winter activities available (weather permitting) and take photos. Lunch at a mountain restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 5 · City tour and shopping 🛍️', plan: 'Breakfast at the hotel. Visit Ala-Too Square, central Bishkek and its historical and cultural sights, then markets and shopping malls with free time for shopping and souvenirs. Lunch, then transfer to Manas International Airport for departure.' },
          ],
        },
        {
          id: 'program-winter-6d',
          durationBadge: '6 days · Winter',
          title: 'Winter Program — 6 days / 5 nights',
          subtitle: 'Bishkek · Ala-Archa · Chunkurchak · Alamedin Gorge · Kashka-Suu · Burana',
          summary:
            'Six days among snow-covered mountains: a cable car, skiing and winter activities in the most beautiful gorges near Bishkek, plus a city tour and shopping.',
          itinerary: [
            { day: 'Day 1 · Ala-Archa National Park 🏔️', plan: 'Meet at Manas International Airport, transfer to the hotel and breakfast. Drive to Ala-Archa National Park to enjoy the snow-covered mountains, walk around the park and take photos, and ride the cable car for mountain views from above (subject to availability). Lunch at a restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 2 · Chunkurchak — the Cold River ❄️', plan: 'Breakfast at the hotel, then drive to Chunkurchak (the “Cold River”). Enjoy the mountain scenery, snow and winter activities, try skiing down the mountain and take photos in nature. Lunch at a mountain restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 3 · Alamedin Gorge 🌨️', plan: 'Breakfast at the hotel and drive to the Alamedin Gorge. Enjoy the winter mountain landscapes and visit the most beautiful spots of the gorge (depending on road conditions), including the “12 Hearths” resort. Lunch at a mountain restaurant and free time in nature, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 4 · Kashka-Suu Gorge 🏔️', plan: 'Breakfast at the hotel and drive to the Kashka-Suu Gorge. Enjoy the snow-covered mountains and winter nature, take part in the winter activities available (weather permitting) and take photos. Lunch at a mountain restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 5 · Burana Tower and Gaui resort 🕌', plan: 'Breakfast at the hotel and drive to the Tokmok area. Visit the historic Burana Tower, learn about the ancient civilisation and take photos, then continue to the Gaui resort to enjoy the winter atmosphere and scenery. Lunch at the resort and free time with the activities available, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 6 · City tour and shopping 🛍️', plan: 'Breakfast at the hotel. Visit Ala-Too Square, central Bishkek and its historical and cultural sights, then markets and shopping malls with free time for shopping and souvenirs. Lunch, then transfer to Manas International Airport for departure.' },
          ],
        },
        {
          id: 'program-winter-7d',
          durationBadge: '7 days · Winter',
          title: 'Winter Program — 7 days / 6 nights',
          subtitle: 'Bishkek · Ala-Archa · Chunkurchak · Issyk-Kul · Karakol · Jeti-Oguz',
          summary:
            'A big winter journey from the mountains around Bishkek to Karakol via Lake Issyk-Kul: Jeti-Oguz Gorge, a cable car and skiing, plus a city tour and shopping.',
          itinerary: [
            { day: 'Day 1 · Ala-Archa National Park 🏔️', plan: 'Meet at Manas International Airport, hotel check-in, breakfast and rest. Drive to Ala-Archa National Park to enjoy the mountain views and snow and take photos. Return to the capital, dinner and overnight at the hotel.' },
            { day: 'Day 2 · Chunkurchak resort ❄️', plan: 'Breakfast at the hotel and drive to the Chunkurchak resort. Enjoy the winter nature and mountain scenery and the winter activities available (depending on weather and operation). Lunch at a mountain restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 3 · Drive to Karakol 🚗', plan: 'Breakfast and hotel check-out, then drive to Karakol along Lake Issyk-Kul, enjoying the scenery with stops for photos, rest and lunch. Arrive in Karakol and check in, dinner and overnight in Karakol.' },
            { day: 'Day 4 · Jeti-Oguz Gorge — Seven Bulls ❤️', plan: 'Breakfast at the hotel and drive to the famous Jeti-Oguz Gorge. See the rock formations known as the Seven Bulls and the Broken Heart, enjoy the snowy mountain views and take photos. Lunch, return to Karakol, dinner and overnight at the hotel.' },
            { day: 'Day 5 · Skiing and cable car in Karakol 🎿', plan: 'Breakfast at the hotel and drive to the Karakol ski resort. Ride the cable car to see the snow-covered mountains and try winter activities and skiing depending on conditions and skill level. Lunch at the resort, return to the hotel, dinner and overnight in Karakol.' },
            { day: 'Day 6 · Return to Bishkek', plan: 'Breakfast, hotel check-out and drive back to Bishkek, enjoying the scenery with a stop for lunch and rest. Arrive in Bishkek and check in, free time to rest and overnight at the hotel.' },
            { day: 'Day 7 · City tour and shopping 🛍️', plan: 'Breakfast at the hotel. Tour of central Bishkek, the historic Ala-Too Square and the main cultural sights, then markets and shopping malls for shopping and gifts. Transfer to Manas International Airport for departure.' },
          ],
          included: [
            'Airport meet & greet and drop-off',
            'Hotel accommodation',
            'Private transport for the whole trip',
            'Fuel and driver services',
            'The sightseeing tours listed in the program',
            'Help with arranging winter activities',
          ],
        },
        {
          id: 'program-winter-8d',
          durationBadge: '8 days · Winter',
          title: 'Winter Program — 8 days / 7 nights',
          subtitle: 'Bishkek · Ala-Archa · Chunkurchak · Issyk-Kul · Karakol · Jeti-Oguz · Jyrgalan',
          summary:
            'Our biggest winter journey from the mountains around Bishkek to Karakol via Lake Issyk-Kul: Jeti-Oguz Gorge and skiing at the Karakol and Ala-Too Jyrgalan resorts, plus a city tour and shopping.',
          itinerary: [
            { day: 'Day 1 · Ala-Archa National Park 🏔️', plan: 'Meet at Manas International Airport, hotel check-in, breakfast and rest. Drive to Ala-Archa National Park to enjoy the mountain views and snow and take photos. Return to the capital, dinner and overnight at the hotel.' },
            { day: 'Day 2 · Chunkurchak resort ❄️', plan: 'Breakfast at the hotel and drive to the Chunkurchak resort. Enjoy the winter nature and mountain scenery and the winter activities available (depending on weather and operation). Lunch at a mountain restaurant, return to Bishkek, dinner and overnight at the hotel.' },
            { day: 'Day 3 · Drive to Karakol 🚗', plan: 'Breakfast and hotel check-out, then drive to Karakol along Lake Issyk-Kul, enjoying the scenery with stops for photos, rest and lunch. Arrive in Karakol and check in, dinner and overnight in Karakol.' },
            { day: 'Day 4 · Jeti-Oguz Gorge — Seven Bulls ❤️', plan: 'Breakfast at the hotel and drive to the famous Jeti-Oguz Gorge. See the rock formations known as the Seven Bulls and the Broken Heart, enjoy the snowy mountain views and take photos. Lunch, return to Karakol, dinner and overnight at the hotel.' },
            { day: 'Day 5 · Skiing and cable car in Karakol 🎿', plan: 'Breakfast at the hotel and drive to the Karakol ski resort. Ride the cable car to see the snow-covered mountains and try winter activities and skiing depending on conditions and skill level. Lunch at the resort, return to the hotel, dinner and overnight in Karakol.' },
            { day: 'Day 6 · Ala-Too resort — Jyrgalan 🏔️', plan: 'Breakfast at the hotel and drive to the new Ala-Too resort in the Jyrgalan area. Enjoy the snowy mountain views and try the cable car, skiing and the winter activities available. Lunch in the area, return to Karakol, dinner and overnight at the hotel.' },
            { day: 'Day 7 · Return to Bishkek', plan: 'Breakfast, hotel check-out and drive back to Bishkek, enjoying the scenery with a stop for lunch and rest. Arrive in Bishkek and check in, free time to rest and overnight at the hotel.' },
            { day: 'Day 8 · City tour and shopping 🛍️', plan: 'Breakfast at the hotel. Tour of central Bishkek, the historic Ala-Too Square and the main cultural sights, then markets and shopping malls for shopping and gifts. Transfer to Manas International Airport for departure.' },
          ],
          included: [
            'Airport meet & greet and drop-off',
            'Hotel accommodation',
            'Private transport for the whole trip',
            'Fuel and driver services',
            'The sightseeing tours listed in the program',
            'Help with arranging winter activities',
          ],
          stays: [
            'Bishkek: 2 nights at the start of the trip',
            'Karakol: 4 nights',
            'Bishkek: 1 night before departure',
          ],
        },
      ],
    },
    whyUs: {
      kicker: 'The Nahr Standard',
      heading: 'Warm Hospitality Backed by Local Precision',
      subheading:
        'We bridge Gulf family expectations with deep Kyrgyz mountain expertise—delivering complete privacy, halal dining assurance, and dependable logistics.',
      emeraldPanelTitle: 'On-the-ground specialists in Bishkek',
      emeraldPanelBody:
        'From your arrival at Manas Airport until your final departure, our dedicated local operations team manages every driver, hotel, and mountain pass directly without third-party brokers.',
      emeraldPanelStat: '1,200+',
      emeraldPanelStatLabel: 'GCC & international families hosted since 2019',
      pillars: [
        {
          num: '01.',
          title: '100% Halal Dining & Family Privacy',
          description:
            'Every hotel, chalet, and mountain restaurant is vetted for certified halal food and family-friendly privacy.',
        },
        {
          num: '02.',
          title: 'Trilingual Chauffeurs & Guides',
          description:
            'Fluent Arabic, English, and Russian guides who know Kyrgyzstan’s scenic routes and quiet viewpoints intimately.',
        },
        {
          num: '03.',
          title: 'Mountain-Ready 4×4 Fleet',
          description:
            'Modern, climate-controlled SUVs and executive vans inspected before every alpine departure.',
        },
        {
          num: '04.',
          title: 'Transparent All-Clear Pricing',
          description:
            'Detailed itineraries with clear inclusions, zero hidden park fees, and direct WhatsApp coordination.',
        },
      ],
      testimonialsHeading: 'Guest Reviews',
      testimonials: [],
      reviews: {
        emptyTitle: 'No reviews yet — be the first!',
        emptyBody:
          'Travelled with Nahr Travel? Share your experience — your review helps other families choose their trip.',
        formTitle: 'Leave a review',
        nameLabel: 'Your Name',
        namePlaceholder: 'e.g. Ahmed',
        originLabel: 'Where are you from? (Optional)',
        originPlaceholder: 'e.g. Dubai, UAE',
        ratingLabel: 'Rating',
        textLabel: 'Your Review',
        textPlaceholder: 'What did you enjoy about the trip?',
        submitCta: 'Send Review',
        whatsappIntro: 'Hello Nahr Travel! I would like to leave a review for the website:',
        errorRequired: 'Please enter your name, a rating and your review.',
        successTitle: 'One last step: send it on WhatsApp',
        successBody:
          'We have prepared a WhatsApp message with your review. Tap “Send” in WhatsApp — once checked, your review will appear on the website. Thank you!',
        anotherCta: 'Leave another review',
      },
    },
    contact: {
      kicker: 'Plan Your Journey',
      heading: 'Request a Tailor-Made Kyrgyzstan Itinerary',
      subheading:
        'Share your preferred travel dates and group size. Our Bishkek travel concierge will reply within two hours with a custom proposal.',
      phoneLabel: 'Direct Phone & WhatsApp',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g. Abdullah Al-Subaie',
        contactLabel: 'WhatsApp Number or Email',
        contactPlaceholder: '+971 5X XXX XXXX',
        travelersLabel: 'Number of Travelers',
        adultsLabel: 'Number of Adults',
        childrenLabel: 'Number of Children',
        arrivalDateLabel: 'Arrival Date',
        departureDateLabel: 'Departure Date',
        nightsLabel: 'nights',
        calendarDoneLabel: 'Done',
        packageLabel: 'Tour Package',
        packageOptions: [
          { id: '4-star', label: '4-Star' },
          { id: '5-star', label: '5-Star' },
        ],
        selectionLabel: 'Tour Type',
        tourTypeOptions: [
          { id: 'family', label: 'Family Tour' },
          { id: 'private', label: 'Private Tour' },
        ],
        notesLabel: 'Additional Notes (Optional)',
        notesPlaceholder: 'Let us know about children, room preferences, or special requests...',
        submitCta: 'Send Booking Request',
        errorRequired: 'Please enter your full name and contact details.',
        errorContact: 'Please provide a valid WhatsApp number or email address.',
        errorDates: 'Departure date must be after the arrival date.',
        successTitle: 'One last step: send it on WhatsApp',
        successBody:
          'We have prepared a WhatsApp message with your request details. Tap “Send” in WhatsApp so it reaches your concierge, and we will reply shortly.',
        resetCta: 'Submit Another Request',
        whatsappIntro: 'Hello Nahr Travel! I would like to book a tour:',
        openWhatsAppCta: 'Open WhatsApp',
      },
    },
    modal: {
      title: 'Private Tour Inquiry',
      subtitle: 'Complete the form below to receive a customized 4-Star or 5-Star itinerary.',
      closeLabel: 'Close booking dialog',
    },
    footer: {
      tagline:
        'Your trusted partner for luxury halal-friendly family and private travel across Kyrgyzstan.',
      quickLinksTitle: 'Explore',
      contactTitle: 'Reach Us',
      rights: '© 2026 Nahr Travel | النهر للسياحة. All rights reserved.',
    },
  },
  ru: {
    dir: 'ltr',
    brand: 'Nahr Travel | النهر للسياحة',
    nav: {
      home: 'Главная',
      destinations: 'Направления',
      winter: 'Зимние туры',
      packages: 'Туры',
      whyUs: 'О нас',
      contact: 'Контакты',
      bookNow: 'Забронировать',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    hero: {
      kicker: 'Бишкек · Иссык-Куль · Горы Тянь-Шаня',
      headline: 'Откройте первозданную красоту Кыргызстана в безупречном комфорте',
      subheadline:
        'Индивидуальные и семейные туры премиум-класса для гостей из стран Персидского залива и международных путешественников: халяль-сервис, внедорожники 4×4 и гиды со знанием арабского, английского и русского языков.',
      exploreCta: 'Смотреть туры',
      whatsappCta: 'Написать в WhatsApp',
      whatsappMessage:
        'Здравствуйте, Nahr Travel! Хотел бы узнать подробнее о турах по Кыргызстану.',
      winterBadge: 'Зимний сезон 2026/27 · Зимние туры',
      metrics: [
        { value: '100%', label: 'Сертифицированное халяль-питание' },
        { value: '4×4', label: 'Премиальный горный автопарк' },
      ],
    },
    destinations: {
      kicker: 'Зимний сезон 2026/27',
      heading: 'Наши направления',
      subheading:
        'Вращайте 3D-орбиту из 4 зимних направлений Кыргызстана и откройте программу выбранного путешествия.',
      planCta: 'Подробнее о туре',
      prevLabel: 'Предыдущее направление',
      nextLabel: 'Следующее направление',
      dotsLabel: 'Выбор направления',
      modalProgramLabel: 'Программа тура',
      modalBookingLabel: 'Бронирование маршрута',
      modalCloseLabel: 'Закрыть окно тура',
      selectedDestinationPrefix: 'Выбранное направление',
      items: [
        {
          id: 'bishkek',
          image: 'src/assets/images/winter_bishkek.jpg',
          title: 'Бишкек зимой',
          subtitle: 'Площадь Ала-Тоо · Новогодние огни · Ошский базар',
          shortDescription:
            'Заснеженная столица у подножия гор: праздничная площадь Ала-Тоо, уютные халяль-рестораны и восточный базар.',
          accentColor: '#123E63',
          programTitle: 'Программа тура: Бишкек зимой',
          programDuration: 'Маршрут 2 дня (легко совместить с горами)',
          programItinerary: [
            {
              day: 'День 1',
              plan: 'Встреча в аэропорту Манас, размещение в отеле и вечерняя прогулка по праздничной площади Ала-Тоо.',
            },
            {
              day: 'День 2',
              plan: 'Обзорная экскурсия: парк Панфилова, Ошский базар с сухофруктами и специями, ужин национальной кухней.',
            },
          ],
        },
        {
          id: 'ala-archa',
          image: 'src/assets/images/winter_ala_archa.jpg',
          title: 'Зимняя Ала-Арча',
          subtitle: 'Заснеженные ели · Ледниковая река · 40 км от Бишкека',
          shortDescription:
            'Национальный парк в часе езды от города: тянь-шаньские ели в снегу, скалы и тишина зимнего ущелья.',
          accentColor: '#0E7490',
          programTitle: 'Программа тура: Национальный парк Ала-Арча',
          programDuration: 'Маршрут 1 день',
          programItinerary: [
            {
              day: 'Утро',
              plan: 'Выезд из Бишкека в национальный парк Ала-Арча — около 40 км, примерно 1 час в пути.',
            },
            {
              day: 'День',
              plan: 'Прогулка по заснеженной тропе вдоль реки, фотосессия среди елей и горячий чай с видом на горы.',
            },
            {
              day: 'Вечер',
              plan: 'Возвращение в Бишкек и ужин в халяль-ресторане.',
            },
          ],
        },
        {
          id: 'chunkurchak',
          image: 'src/assets/images/winter_chunkurchak.jpg',
          title: 'Чункурчак',
          subtitle: 'Горнолыжная база · Подъёмники · Рядом с Бишкеком',
          shortDescription:
            'Ближайший к столице горнолыжный курорт: широкие склоны для новичков, подъёмники и панорама снежных вершин.',
          accentColor: '#1D4ED8',
          programTitle: 'Программа тура: катание в Чункурчаке',
          programDuration: 'Маршрут 1 день',
          programItinerary: [
            {
              day: 'Утро',
              plan: 'Выезд из Бишкека в ущелье Чункурчак — около 1 часа в пути.',
            },
            {
              day: 'День',
              plan: 'Прокат лыж и сноубордов, занятие с инструктором для начинающих, тюбинг для детей.',
            },
            {
              day: 'Вечер',
              plan: 'Обед в кафе с видом на горы и возвращение в Бишкек.',
            },
          ],
        },
        {
          id: 'karakol',
          image: 'src/assets/images/winter_karakol.jpg',
          title: 'Каракол',
          subtitle: 'Горнолыжная база · Вид на Иссык-Куль · Горячие источники',
          shortDescription:
            'Главный горнолыжный курорт страны: трассы среди елей с видом на Иссык-Куль и тёплые источники после катания.',
          accentColor: '#334155',
          programTitle: 'Программа тура: Каракол и горячие источники',
          programDuration: 'Маршрут 3 дня (расширяется до 5–7 дней)',
          programItinerary: [
            {
              day: 'День 1',
              plan: 'Переезд из Бишкека в Каракол вдоль берега Иссык-Куля и размещение в отеле.',
            },
            {
              day: 'День 2',
              plan: 'Горнолыжная база Каракол: подъёмники, трассы среди елей и вид на Иссык-Куль.',
            },
            {
              day: 'День 3',
              plan: 'Отдых в горячих источниках Ак-Суу среди снегов и возвращение в Бишкек.',
            },
          ],
        },
      ],
    },
    winter: {
      kicker: 'Зимний сезон в Кыргызстане',
      heading: 'Зимние туры',
      subheading:
        'Заснеженные горы, катание на лыжах среди еловых лесов и горячие источники под открытым небом. Индивидуальные зимние программы для семей с халяль-питанием и гидами со знанием арабского.',
      seasonLabel: 'Сезон',
      seasonValue: 'Декабрь – март',
      cta: 'Узнать программу и цену',
      whatsappMessage: 'Здравствуйте, Nahr Travel! Хочу узнать подробнее о зимнем туре:',
      note: 'Длительность и программу поездки подбираем под ваши пожелания и состав семьи.',
      items: [
        {
          id: 'karakol-ski',
          icon: 'ski',
          title: 'Лыжи в Караколе',
          location: 'Горнолыжная база Каракол · Тянь-Шань',
          description:
            'Самый известный горнолыжный курорт Кыргызстана: трассы среди еловых лесов, мягкий снег и виды на вершины Тянь-Шаня.',
          highlights: [
            'Трассы для новичков и опытных',
            'Занятия с инструктором для взрослых и детей',
            'Прокат снаряжения и зимней одежды',
          ],
        },
        {
          id: 'hot-springs',
          icon: 'springs',
          title: 'Горячие источники среди снегов',
          location: 'Ак-Суу · Иссык-Кульская область',
          description:
            'Отдых в тёплых термальных бассейнах под открытым небом в окружении заснеженных гор.',
          highlights: [
            'Термальные бассейны под открытым небом',
            'Тёплое и уютное размещение',
            'Подходит для всей семьи',
          ],
        },
        {
          id: 'ala-archa-winter',
          icon: 'forest',
          title: 'Зимняя Ала-Арча',
          location: 'Рядом с Бишкеком · ущелье Ала-Арча',
          description:
            'Поездка на день из Бишкека в заснеженное ущелье: прогулки среди елей и игры в снегу для детей.',
          highlights: [
            'Около часа езды от Бишкека',
            'Лёгкие прогулки по снегу',
            'Катание на санках для детей',
          ],
        },
        {
          id: 'issyk-kul-winter',
          icon: 'lake',
          title: 'Иссык-Куль зимой',
          location: 'Побережье Иссык-Куля',
          description:
            'Горное озеро, которое не замерзает зимой, в окружении снежных вершин. Тихие курорты со спа и потрясающими видами.',
          highlights: [
            'Снежные вершины над озером',
            'Курорты со спа и тёплыми бассейнами',
            'Фотопрогулки и спокойные экскурсии',
          ],
        },
      ],
    },
    packages: {
      tiers: {
        kicker: 'Категории турпакетов',
        heading: 'Два турпакета: 4-звёздочный и 5-звёздочный',
        subheading:
          'Любой маршрут можно оформить с проживанием в проверенных отелях 4★ или в премиальных отелях и виллах 5★.',
        items: [
          {
            id: '4-star',
            kicker: 'Категория 4 звезды',
            title: '4-звёздочный турпакет',
            subtitle: 'Комфортабельные отели 4★, удобный транспорт и чёткая логистика',
            features: [
              'Проверенные семейные отели 4 звезды и уютные курорты в Бишкеке и на Иссык-Куле',
              'Современный минивэн или комфортный кроссовер с кондиционером и водителем',
              'Опытный местный водитель-гид (арабский, английский или русский язык)',
              'Ежедневные завтраки в отелях и подбор сертифицированных халяль-ресторанов',
              'Встреча и проводы в аэропорту Манас и поддержка в WhatsApp',
            ],
            cta: 'Выбрать 4-звёздочный пакет',
          },
          {
            id: '5-star',
            kicker: 'Категория 5 звёзд',
            title: '5-звёздочный турпакет',
            subtitle: 'Лучшие отели 5★, люксовые внедорожники и персональный консьерж',
            features: [
              'Премиальные отели 5 звёзд, люксы и приватные виллы на берегу Иссык-Куля',
              'Флагманские внедорожники 4×4 бизнес-класса (Toyota Land Cruiser / Lexus)',
              'Персональный гид со свободным арабским, английским и русским языками',
              'Ускоренная встреча в аэропорту Манас и особое гостеприимство по прилёте',
              'Полная свобода графика дня, индивидуальные экскурсии и входные билеты',
            ],
            cta: 'Выбрать 5-звёздочный пакет',
          },
        ],
      },
      kicker: 'Гибкие маршруты по дням',
      heading: 'Программы туров',
      subheading:
        'Продуманные семейные и индивидуальные программы с личным транспортом 4×4, отелями высокого класса и халяль-сервисом. Оставьте заявку для расчёта вашего маршрута.',
      bookTourCta: 'Запросить детали тура',
      route: {
        cta: 'Маршрут на карте',
        title: 'Маршрут и программа по дням',
        overview: 'Обзор',
        daysLabel: 'дней',
        placesLabel: 'мест',
        kmUnit: 'км',
        kmLabel: 'км в пути',
        mapLabel: 'Карта',
        satelliteLabel: 'Спутник',
        note: 'Выберите день, чтобы увидеть его места на карте. Линии маршрута и расстояния примерные.',
        closeLabel: 'Закрыть карту',
      },
      items: [
        {
          id: 'program-winter-4d',
          durationBadge: '4 дня · Зима',
          title: 'Зимняя программа — 4 дня / 3 ночи',
          subtitle: 'Бишкек · Ала-Арча · Чункурчак · Аламединское ущелье',
          summary:
            'Зимний отдых среди заснеженных гор: катание на лыжах, канатная дорога, экскурсия по столице и шопинг.',
          itinerary: [
            { day: 'День 1 · Национальный парк Ала-Арча 🏔️', plan: 'Встреча в международном аэропорту Манас, заселение в отель и завтрак. Поездка в национальный парк Ала-Арча: заснеженные горы, прогулка по парку и фото на память, подъём на канатной дороге и вид с горы (при наличии). Обед в ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 2 · Чункурчак — «Холодная река» ❄️', plan: 'Завтрак в отеле и поездка в Чункурчак («Холодная река»). Горные виды, снег и зимние развлечения, катание на лыжах с горы и фото среди природы. Обед в горном ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 3 · Аламединское ущелье 🌨️', plan: 'Завтрак в отеле и поездка в Аламединское ущелье. Зимняя горная природа и самые красивые места ущелья (в зависимости от состояния дороги), посещение курорта «12 очагов». Обед в горном ресторане и отдых на природе, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 4 · Экскурсия по столице и шопинг 🛍️', plan: 'Завтрак в отеле. Площадь Ала-Тоо, центр Бишкека, исторические и культурные достопримечательности, рынки и торговые центры, свободное время для покупок и подарков. Обед и трансфер в международный аэропорт Манас к вылету.' },
          ],
        },
        {
          id: 'program-winter-5d',
          durationBadge: '5 дней · Зима',
          title: 'Зимняя программа — 5 дней / 4 ночи',
          subtitle: 'Бишкек · Ала-Арча · Чункурчак · Аламединское ущелье · Кашка-Суу',
          summary:
            'Пять дней среди заснеженных гор: канатная дорога, лыжи и зимние развлечения в самых красивых ущельях рядом с Бишкеком, экскурсия по столице и шопинг.',
          itinerary: [
            { day: 'День 1 · Национальный парк Ала-Арча 🏔️', plan: 'Встреча в международном аэропорту Манас, заселение в отель и завтрак. Поездка в национальный парк Ала-Арча: заснеженные горы, прогулка по парку и фото на память, подъём на канатной дороге с видом на горы сверху (при наличии). Обед в ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 2 · Чункурчак — «Холодная река» ❄️', plan: 'Завтрак в отеле и поездка в Чункурчак («Холодная река»). Горные виды, снег и зимние развлечения, катание на лыжах с горы и фото среди природы. Обед в горном ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 3 · Аламединское ущелье 🌨️', plan: 'Завтрак в отеле и поездка в Аламединское ущелье. Зимняя горная природа и самые красивые места ущелья (в зависимости от состояния дороги), посещение курорта «12 очагов». Обед в горном ресторане и отдых на природе, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 4 · Ущелье Кашка-Суу 🏔️', plan: 'Завтрак в отеле и поездка в ущелье Кашка-Суу. Заснеженные горы и зимняя природа, зимние развлечения по погоде и фото на память. Обед в горном ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 5 · Экскурсия по столице и шопинг 🛍️', plan: 'Завтрак в отеле. Площадь Ала-Тоо, центр Бишкека, исторические и культурные достопримечательности, рынки и торговые центры, свободное время для покупок и сувениров. Обед и трансфер в международный аэропорт Манас к вылету.' },
          ],
        },
        {
          id: 'program-winter-6d',
          durationBadge: '6 дней · Зима',
          title: 'Зимняя программа — 6 дней / 5 ночей',
          subtitle: 'Бишкек · Ала-Арча · Чункурчак · Аламединское ущелье · Кашка-Суу · Бурана',
          summary:
            'Шесть дней среди заснеженных гор: канатная дорога, лыжи и зимние развлечения в самых красивых ущельях рядом с Бишкеком, экскурсия по столице и шопинг.',
          itinerary: [
            { day: 'День 1 · Национальный парк Ала-Арча 🏔️', plan: 'Встреча в международном аэропорту Манас, заселение в отель и завтрак. Поездка в национальный парк Ала-Арча: заснеженные горы, прогулка по парку и фото на память, подъём на канатной дороге с видом на горы сверху (при наличии). Обед в ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 2 · Чункурчак — «Холодная река» ❄️', plan: 'Завтрак в отеле и поездка в Чункурчак («Холодная река»). Горные виды, снег и зимние развлечения, катание на лыжах с горы и фото среди природы. Обед в горном ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 3 · Аламединское ущелье 🌨️', plan: 'Завтрак в отеле и поездка в Аламединское ущелье. Зимняя горная природа и самые красивые места ущелья (в зависимости от состояния дороги), посещение курорта «12 очагов». Обед в горном ресторане и отдых на природе, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 4 · Ущелье Кашка-Суу 🏔️', plan: 'Завтрак в отеле и поездка в ущелье Кашка-Суу. Заснеженные горы и зимняя природа, зимние развлечения по погоде и фото на память. Обед в горном ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 5 · Башня Бурана и курорт «Гауи» 🕌', plan: 'Завтрак в отеле и поездка в район Токмока. Историческая башня Бурана, рассказ о древней цивилизации и фото на память, затем курорт «Гауи»: зимняя атмосфера и красивые виды. Обед на курорте и отдых с доступными развлечениями, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 6 · Экскурсия по столице и шопинг 🛍️', plan: 'Завтрак в отеле. Площадь Ала-Тоо, центр Бишкека, исторические и культурные достопримечательности, рынки и торговые центры, свободное время для покупок и сувениров. Обед и трансфер в международный аэропорт Манас к вылету.' },
          ],
        },
        {
          id: 'program-winter-7d',
          durationBadge: '7 дней · Зима',
          title: 'Зимняя программа — 7 дней / 6 ночей',
          subtitle: 'Бишкек · Ала-Арча · Чункурчак · Иссык-Куль · Каракол · Джеты-Огуз',
          summary:
            'Большое зимнее путешествие от гор Бишкека до Каракола через Иссык-Куль: ущелье Джеты-Огуз, канатная дорога и лыжи, экскурсия по столице и шопинг.',
          itinerary: [
            { day: 'День 1 · Национальный парк Ала-Арча 🏔️', plan: 'Встреча в международном аэропорту Манас, заселение в отель, завтрак и отдых. Поездка в национальный парк Ала-Арча: горные виды, снег и фото на память. Возвращение в столицу, ужин и ночь в отеле.' },
            { day: 'День 2 · Курорт Чункурчак ❄️', plan: 'Завтрак в отеле и поездка на курорт Чункурчак. Зимняя природа, горные виды и зимние развлечения (по погоде и работе курорта). Обед в горном ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 3 · Дорога в Каракол 🚗', plan: 'Завтрак и выселение из отеля, переезд в Каракол вдоль озера Иссык-Куль. Красивые виды по дороге, остановки для фото, отдыха и обеда. Прибытие в Каракол и заселение в отель, ужин и ночь в Караколе.' },
            { day: 'День 4 · Ущелье Джеты-Огуз — «Семь быков» ❤️', plan: 'Завтрак в отеле и поездка в знаменитое ущелье Джеты-Огуз. Скалы «Семь быков» и «Разбитое сердце», заснеженные горы и фото на память. Обед, возвращение в Каракол, ужин и ночь в отеле.' },
            { day: 'День 5 · Лыжи и канатная дорога в Караколе 🎿', plan: 'Завтрак в отеле и поездка на горнолыжный курорт Каракол. Подъём на канатной дороге с видом на снежные горы, зимние развлечения и катание на лыжах по условиям и уровню участников. Обед на курорте, возвращение в отель, ужин и ночь в Караколе.' },
            { day: 'День 6 · Возвращение в Бишкек', plan: 'Завтрак, выселение и переезд в Бишкек. Красивые виды по дороге, остановка на обед и отдых. Прибытие в Бишкек и заселение в отель, свободное время и ночь в отеле.' },
            { day: 'День 7 · Экскурсия по городу и шопинг 🛍️', plan: 'Завтрак в отеле. Центр Бишкека, историческая площадь Ала-Тоо и главные культурные места, рынки и торговые центры для покупок и подарков. Трансфер в международный аэропорт Манас к вылету.' },
          ],
          included: [
            'Встреча и проводы в аэропорту',
            'Проживание в отеле',
            'Личный транспорт на всю поездку',
            'Топливо и услуги водителя',
            'Экскурсии, указанные в программе',
            'Помощь в организации зимних развлечений',
          ],
        },
        {
          id: 'program-winter-8d',
          durationBadge: '8 дней · Зима',
          title: 'Зимняя программа — 8 дней / 7 ночей',
          subtitle: 'Бишкек · Ала-Арча · Чункурчак · Иссык-Куль · Каракол · Джеты-Огуз · Джыргалан',
          summary:
            'Самое большое зимнее путешествие от гор Бишкека до Каракола через Иссык-Куль: ущелье Джеты-Огуз и лыжи на курортах Каракол и Ала-Тоо в Джыргалане, экскурсия по столице и шопинг.',
          itinerary: [
            { day: 'День 1 · Национальный парк Ала-Арча 🏔️', plan: 'Встреча в международном аэропорту Манас, заселение в отель, завтрак и отдых. Поездка в национальный парк Ала-Арча: горные виды, снег и фото на память. Возвращение в столицу, ужин и ночь в отеле.' },
            { day: 'День 2 · Курорт Чункурчак ❄️', plan: 'Завтрак в отеле и поездка на курорт Чункурчак. Зимняя природа, горные виды и зимние развлечения (по погоде и работе курорта). Обед в горном ресторане, возвращение в Бишкек, ужин и ночь в отеле.' },
            { day: 'День 3 · Дорога в Каракол 🚗', plan: 'Завтрак и выселение из отеля, переезд в Каракол вдоль озера Иссык-Куль. Красивые виды по дороге, остановки для фото, отдыха и обеда. Прибытие в Каракол и заселение в отель, ужин и ночь в Караколе.' },
            { day: 'День 4 · Ущелье Джеты-Огуз — «Семь быков» ❤️', plan: 'Завтрак в отеле и поездка в знаменитое ущелье Джеты-Огуз. Скалы «Семь быков» и «Разбитое сердце», заснеженные горы и фото на память. Обед, возвращение в Каракол, ужин и ночь в отеле.' },
            { day: 'День 5 · Лыжи и канатная дорога в Караколе 🎿', plan: 'Завтрак в отеле и поездка на горнолыжный курорт Каракол. Подъём на канатной дороге с видом на снежные горы, зимние развлечения и катание на лыжах по условиям и уровню участников. Обед на курорте, возвращение в отель, ужин и ночь в Караколе.' },
            { day: 'День 6 · Курорт Ала-Тоо — Джыргалан 🏔️', plan: 'Завтрак в отеле и поездка на новый курорт Ала-Тоо в районе Джыргалана. Снежные горы, канатная дорога, лыжи и зимние развлечения. Обед на месте, возвращение в Каракол, ужин и ночь в отеле.' },
            { day: 'День 7 · Возвращение в Бишкек', plan: 'Завтрак, выселение и переезд в Бишкек. Красивые виды по дороге, остановка на обед и отдых. Прибытие в Бишкек и заселение в отель, свободное время и ночь в отеле.' },
            { day: 'День 8 · Экскурсия по городу и шопинг 🛍️', plan: 'Завтрак в отеле. Центр Бишкека, историческая площадь Ала-Тоо и главные культурные места, рынки и торговые центры для покупок и подарков. Трансфер в международный аэропорт Манас к вылету.' },
          ],
          included: [
            'Встреча и проводы в аэропорту',
            'Проживание в отеле',
            'Личный транспорт на всю поездку',
            'Топливо и услуги водителя',
            'Экскурсии, указанные в программе',
            'Помощь в организации зимних развлечений',
          ],
          stays: [
            'Бишкек: 2 ночи в начале поездки',
            'Каракол: 4 ночи',
            'Бишкек: 1 ночь перед вылетом',
          ],
        },
      ],
    },
    whyUs: {
      kicker: 'Стандарты Nahr Travel',
      heading: 'Гостеприимство Востока и точность местного сервиса',
      subheading:
        'Мы объединяем высокие ожидания гостей из стран Залива и международных путешественников с безупречной логистикой в горах Кыргызстана.',
      emeraldPanelTitle: 'Собственный офис в центре Бишкека',
      emeraldPanelBody:
        'С момента прилёта в аэропорт Манас и до вылета наша команда напрямую координирует транспорт, отели и горные маршруты без посредников.',
      emeraldPanelStat: '1 200+',
      emeraldPanelStatLabel: 'Семей из стран Залива и мира приняли с 2019 года',
      pillars: [
        {
          num: '01.',
          title: '100% халяль и семейная приватность',
          description:
            'Мы проверяем каждый отель, шале и ресторан на соответствие стандартам халяль и требованиям семейного уединения.',
        },
        {
          num: '02.',
          title: 'Водители и гиды со знанием 3 языков',
          description:
            'Свободное владение арабским, английским и русским языками, а также глубокое знание горных маршрутов.',
        },
        {
          num: '03.',
          title: 'Надёжный автопарк 4×4',
          description:
            'Современные просторные внедорожники с климат-контролем, проходящие техосмотр перед каждым выездом в горы.',
        },
        {
          num: '04.',
          title: 'Прозрачные условия без скрытых доплат',
          description:
            'Чёткая смета с включённым проживанием, трансферами и поддержкой в WhatsApp на протяжении всей поездки.',
        },
      ],
      testimonialsHeading: 'Отзывы наших путешественников',
      testimonials: [],
      reviews: {
        emptyTitle: 'Пока здесь нет отзывов — станьте первым!',
        emptyBody:
          'Путешествовали с Nahr Travel? Расскажите о поездке — ваш отзыв поможет другим семьям выбрать тур.',
        formTitle: 'Оставьте отзыв',
        nameLabel: 'Ваше имя',
        namePlaceholder: 'Например: Тимур',
        originLabel: 'Откуда вы (необязательно)',
        originPlaceholder: 'Например: Дубай, ОАЭ',
        ratingLabel: 'Оценка',
        textLabel: 'Ваш отзыв',
        textPlaceholder: 'Что понравилось в поездке?',
        submitCta: 'Отправить отзыв',
        whatsappIntro: 'Здравствуйте, Nahr Travel! Хочу оставить отзыв для сайта:',
        errorRequired: 'Пожалуйста, укажите имя, оценку и текст отзыва.',
        successTitle: 'Последний шаг: отправьте отзыв в WhatsApp',
        successBody:
          'Мы подготовили сообщение с вашим отзывом. Нажмите «Отправить» в WhatsApp — после проверки отзыв появится на сайте. Спасибо!',
        anotherCta: 'Оставить ещё один отзыв',
      },
    },
    contact: {
      kicker: 'Создайте свой маршрут',
      heading: 'Запросите персональную программу по Кыргызстану',
      subheading:
        'Укажите желаемые даты и состав группы — наш специалист в Бишкеке подготовит детальное предложение в течение двух часов.',
      phoneLabel: 'Телефон и WhatsApp',
      form: {
        nameLabel: 'Ваше имя',
        namePlaceholder: 'Например: Тимур Ахметов',
        contactLabel: 'Номер WhatsApp или Email',
        contactPlaceholder: '+996 555 XXX XXX',
        travelersLabel: 'Количество гостей',
        adultsLabel: 'Количество взрослых',
        childrenLabel: 'Количество детей',
        arrivalDateLabel: 'Дата прилёта',
        departureDateLabel: 'Дата отъезда',
        nightsLabel: 'ночей',
        calendarDoneLabel: 'Готово',
        packageLabel: 'Турпакет',
        packageOptions: [
          { id: '4-star', label: '4 звезды' },
          { id: '5-star', label: '5 звёзд' },
        ],
        selectionLabel: 'Тип тура',
        tourTypeOptions: [
          { id: 'family', label: 'Семейный тур' },
          { id: 'private', label: 'Частный тур' },
        ],
        notesLabel: 'Пожелания (необязательно)',
        notesPlaceholder: 'Расскажите о детях, предпочтениях по отелям или особых запросах...',
        submitCta: 'Отправить заявку',
        errorRequired: 'Пожалуйста, укажите ваше имя и контакт для связи.',
        errorContact: 'Пожалуйста, введите корректный номер WhatsApp или email.',
        errorDates: 'Дата отъезда должна быть позже даты прилёта.',
        successTitle: 'Последний шаг: отправьте заявку в WhatsApp',
        successBody:
          'Мы подготовили сообщение с вашей заявкой в WhatsApp. Нажмите «Отправить» в WhatsApp, чтобы заявка дошла до менеджера, и мы скоро ответим.',
        resetCta: 'Отправить ещё одну заявку',
        whatsappIntro: 'Здравствуйте, Nahr Travel! Хочу оставить заявку на тур:',
        openWhatsAppCta: 'Открыть WhatsApp',
      },
    },
    modal: {
      title: 'Запрос на индивидуальный тур',
      subtitle: 'Заполните форму, и мы подготовим маршрут с учётом всех ваших пожеланий.',
      closeLabel: 'Закрыть окно бронирования',
    },
    footer: {
      tagline:
        'Ваш надёжный партнёр по премиальному и халяль-дружелюбному туризму в Кыргызстане.',
      quickLinksTitle: 'Навигация',
      contactTitle: 'Контакты',
      rights: '© 2026 Nahr Travel | النهر للسياحة. Все права защищены.',
    },
  },
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}

function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#123E63] via-[#0B2536] to-slate-900 text-white p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Mountain className="w-10 h-10 text-[#D4AF37] mb-3" aria-hidden="true" />
        <span className="text-sm font-semibold tracking-wide text-center text-white/90">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

const EN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const EN_SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const EN_WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y || 2026, (m || 1) - 1, d || 1);
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function formatEnglishDisplay(iso: string): string {
  if (!iso) return 'Select date';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, '0')} ${EN_SHORT_MONTHS[m - 1]} ${y}`;
}

function addDaysIso(iso: string, days: number): string {
  const dt = parseIsoDate(iso);
  dt.setDate(dt.getDate() + days);
  return toIsoDate(dt.getFullYear(), dt.getMonth(), dt.getDate());
}

function diffDaysIso(startIso: string, endIso: string): number {
  const s = parseIsoDate(startIso);
  const e = parseIsoDate(endIso);
  return Math.max(0, Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)));
}

function getTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

interface EnglishDateRangePickerProps {
  arrivalLabel: string;
  departureLabel: string;
  nightsWord: string;
  doneLabel: string;
  arrivalDate: string;
  departureDate: string;
  onChangeArrival: (iso: string) => void;
  onChangeDeparture: (iso: string) => void;
}

function EnglishDateRangePicker({
  arrivalLabel,
  departureLabel,
  nightsWord,
  doneLabel,
  arrivalDate,
  departureDate,
  onChangeArrival,
  onChangeDeparture,
}: EnglishDateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [activeField, setActiveField] = useState<'arrival' | 'departure'>('arrival');
  const [hoverIso, setHoverIso] = useState<string | null>(null);
  const todayIso = getTodayIso();
  const baseYear = parseIsoDate(todayIso).getFullYear();
  const yearOptions = [baseYear, baseYear + 1, baseYear + 2];

  const initial = parseIsoDate(arrivalDate);
  const [viewYear, setViewYear] = useState(initial.getFullYear());
  const [viewMonth, setViewMonth] = useState(initial.getMonth());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const openForField = (field: 'arrival' | 'departure') => {
    if (open && activeField === field) {
      setOpen(false);
      return;
    }
    const target = parseIsoDate(field === 'arrival' ? arrivalDate : departureDate);
    setViewYear(target.getFullYear());
    setViewMonth(target.getMonth());
    setActiveField(field);
    setOpen(true);
  };

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      if (viewYear > yearOptions[0]) {
        setViewMonth(11);
        setViewYear((y) => y - 1);
      }
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      if (viewYear < yearOptions[yearOptions.length - 1]) {
        setViewMonth(0);
        setViewYear((y) => y + 1);
      }
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(d);
  }

  const nightsCount = diffDaysIso(arrivalDate, departureDate);
  const minForActive = activeField === 'arrival' ? todayIso : addDaysIso(arrivalDate, 1);

  const handleDayClick = (iso: string) => {
    if (activeField === 'arrival') {
      onChangeArrival(iso);
      if (iso >= departureDate) {
        onChangeDeparture(addDaysIso(iso, 7));
      }
      setActiveField('departure');
      const nextView = parseIsoDate(iso >= departureDate ? addDaysIso(iso, 7) : departureDate);
      setViewYear(nextView.getFullYear());
      setViewMonth(nextView.getMonth());
    } else {
      if (iso <= arrivalDate) {
        onChangeArrival(iso);
        onChangeDeparture(addDaysIso(iso, 7));
      } else {
        onChangeDeparture(iso);
        setOpen(false);
      }
    }
  };

  const applyQuickDuration = (nights: number) => {
    const nextDep = addDaysIso(arrivalDate, nights);
    onChangeDeparture(nextDep);
    const parsed = parseIsoDate(nextDep);
    setViewYear(parsed.getFullYear());
    setViewMonth(parsed.getMonth());
    setOpen(false);
  };

  const effectiveEnd =
    activeField === 'departure' && hoverIso && hoverIso > arrivalDate ? hoverIso : departureDate;

  return (
    <div ref={containerRef} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {arrivalLabel}
          </label>
          <button
            type="button"
            dir="ltr"
            onClick={() => openForField('arrival')}
            aria-expanded={open && activeField === 'arrival'}
            className={`w-full flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors tabular-nums focus:outline-none focus:ring-2 focus:ring-[#123E63]/20 ${
              open && activeField === 'arrival'
                ? 'border-[#123E63] ring-2 ring-[#123E63]/20'
                : 'border-slate-300 hover:border-[#123E63]'
            }`}
          >
            <span className="font-semibold">{formatEnglishDisplay(arrivalDate)}</span>
            <Calendar className="w-4 h-4 text-[#123E63] shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5 gap-2">
            <label className="block text-sm font-medium text-slate-700">
              {departureLabel}
            </label>
            <span className="text-xs font-semibold text-[#123E63] tabular-nums">
              {nightsCount} {nightsWord}
            </span>
          </div>
          <button
            type="button"
            dir="ltr"
            onClick={() => openForField('departure')}
            aria-expanded={open && activeField === 'departure'}
            className={`w-full flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors tabular-nums focus:outline-none focus:ring-2 focus:ring-[#123E63]/20 ${
              open && activeField === 'departure'
                ? 'border-[#123E63] ring-2 ring-[#123E63]/20'
                : 'border-slate-300 hover:border-[#123E63]'
            }`}
          >
            <span className="font-semibold">{formatEnglishDisplay(departureDate)}</span>
            <Calendar className="w-4 h-4 text-[#123E63] shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div
          dir="ltr"
          lang="en"
          className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-lg"
        >
          {/* Step Indicator & Quick Duration Shortcuts */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
            <div className="inline-flex items-center bg-slate-100 rounded-lg p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => openForField('arrival')}
                className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap ${
                  activeField === 'arrival'
                    ? 'bg-[#123E63] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Arrival
              </button>
              <button
                type="button"
                onClick={() => openForField('departure')}
                className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap ${
                  activeField === 'departure'
                    ? 'bg-[#123E63] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Departure
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {[5, 7, 9, 14].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => applyQuickDuration(n)}
                  className={`px-2 py-1 rounded-md text-xs font-semibold border transition-colors tabular-nums whitespace-nowrap ${
                    nightsCount === n
                      ? 'bg-sky-50 border-[#123E63] text-[#123E63]'
                      : 'border-slate-200 text-slate-600 hover:border-[#123E63] hover:text-[#123E63]'
                  }`}
                >
                  {n}N
                </button>
              ))}
            </div>
          </div>

          {/* Month & Year Navigation */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              <select
                aria-label="Select month"
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-[#123E63] focus:outline-none"
              >
                {EN_MONTHS.map((mName, idx) => (
                  <option key={mName} value={idx}>
                    {mName}
                  </option>
                ))}
              </select>

              <select
                aria-label="Select year"
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-[#123E63] focus:outline-none tabular-nums"
              >
                {yearOptions.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekdays */}
          <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
            {EN_WEEKDAYS.map((wd) => (
              <span key={wd} className="text-xs font-semibold text-slate-500 py-1">
                {wd}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div
            className="grid grid-cols-7 gap-y-1 text-center tabular-nums"
            onMouseLeave={() => setHoverIso(null)}
          >
            {cells.map((day, idx) => {
              if (day === null) {
                return <span key={`empty-${idx}`} />;
              }
              const iso = toIsoDate(viewYear, viewMonth, day);
              const isDisabled = iso < minForActive;
              const isStart = iso === arrivalDate;
              const isEnd = iso === effectiveEnd;
              const isInRange = iso > arrivalDate && iso < effectiveEnd;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  onMouseEnter={() => {
                    if (!isDisabled && activeField === 'departure') setHoverIso(iso);
                  }}
                  onClick={() => handleDayClick(iso)}
                  className={`h-9 w-full rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center justify-center ${
                    isStart || isEnd
                      ? 'bg-[#123E63] text-white font-bold ring-2 ring-[#D4AF37]/70'
                      : isInRange
                      ? 'bg-sky-50 text-[#123E63] font-semibold'
                      : isDisabled
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-[#123E63]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-xs text-slate-500">
            <span className="tabular-nums font-medium">
              {formatEnglishDisplay(arrivalDate)} → {formatEnglishDisplay(departureDate)} (
              {nightsCount} {nightsWord})
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold transition-colors whitespace-nowrap"
            >
              {doneLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface InquiryFormProps {
  t: TranslationDictionary;
  preselectedTourType: TourTypeChoice;
  preselectedPackageTier: PackageTierChoice;
  selectedDestinationLabel?: string;
  onSuccessReset?: () => void;
}

function ReviewForm({ t, hasReviews }: { t: TranslationDictionary; hasReviews: boolean }) {
  const r = t.whyUs.reviews;
  const [name, setName] = useState('');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sentUrl, setSentUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rating || !text.trim()) {
      setError(r.errorRequired);
      return;
    }
    const lines = [
      r.whatsappIntro,
      '',
      `${r.ratingLabel}: ${'⭐'.repeat(rating)} (${rating}/5)`,
      `${r.nameLabel}: ${name.trim()}`,
    ];
    if (origin.trim()) {
      lines.push(`${r.originLabel.replace(/\s*\(.*\)\s*$/, '').replace(/[?؟]$/, '')}: ${origin.trim()}`);
    }
    lines.push(`${r.textLabel}: ${text.trim()}`);
    const url = buildWhatsAppUrl(lines.join('\n'));
    setError('');
    setSentUrl(url);
    openWhatsApp(url);
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#123E63] focus:ring-2 focus:ring-[#123E63]/15';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-2">
        {!hasReviews && (
          <p className="text-lg font-bold text-slate-900 mb-2">{r.emptyTitle}</p>
        )}
        <p className="text-sm text-slate-600 leading-relaxed">{r.emptyBody}</p>
      </div>

      <div className="lg:col-span-3">
        {sentUrl ? (
          <div className="bg-[#123E63] text-white rounded-xl p-6 text-center">
            <div className="w-11 h-11 rounded-full bg-[#D4AF37] text-[#0B2536] flex items-center justify-center mx-auto mb-3">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-lg font-bold mb-2">{r.successTitle}</p>
            <p className="text-sm text-sky-100/90 leading-relaxed max-w-md mx-auto mb-5">
              {r.successBody}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-sky-50 text-[#123E63] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {t.contact.form.openWhatsAppCta}
              </a>
              <button
                type="button"
                onClick={() => {
                  setSentUrl('');
                  setName('');
                  setOrigin('');
                  setRating(0);
                  setText('');
                }}
                className="px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {r.anotherCta}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <p className="text-base font-bold text-slate-900">{r.formTitle}</p>
            {error && (
              <div role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                {error}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="review-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {r.nameLabel}
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={r.namePlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="review-origin" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {r.originLabel}
                </label>
                <input
                  id="review-origin"
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder={r.originPlaceholder}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <span id="review-rating-label" className="block text-sm font-medium text-slate-700 mb-1.5">
                {r.ratingLabel}
              </span>
              <div role="radiogroup" aria-labelledby="review-rating-label" className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n}/5`}
                    onClick={() => setRating(n)}
                    className={`w-10 h-10 rounded-lg text-2xl leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63] ${
                      n <= rating ? 'text-[#D4AF37]' : 'text-slate-300 hover:text-[#D4AF37]/60'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="review-text" className="block text-sm font-medium text-slate-700 mb-1.5">
                {r.textLabel}
              </label>
              <textarea
                id="review-text"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={r.textPlaceholder}
                className={`${inputClass} resize-y`}
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {r.submitCta}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function InquiryForm({
  t,
  preselectedTourType,
  preselectedPackageTier,
  selectedDestinationLabel,
  onSuccessReset,
}: InquiryFormProps) {
  const defaultArrival = addDaysIso(getTodayIso(), 14);
  const defaultDeparture = addDaysIso(defaultArrival, 7);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [travelers, setTravelers] = useState('4');
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('2');
  const [arrivalDate, setArrivalDate] = useState(defaultArrival);
  const [departureDate, setDepartureDate] = useState(defaultDeparture);
  const [packageTier, setPackageTier] = useState<PackageTierChoice>(preselectedPackageTier);
  const [tourType, setTourType] = useState<TourTypeChoice>(preselectedTourType);
  const [notes, setNotes] = useState(selectedDestinationLabel || '');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [requestUrl, setRequestUrl] = useState('');

  useEffect(() => {
    if (selectedDestinationLabel) {
      setNotes(selectedDestinationLabel);
    }
  }, [selectedDestinationLabel]);

  useEffect(() => {
    setTourType(preselectedTourType);
  }, [preselectedTourType]);

  useEffect(() => {
    setPackageTier(preselectedPackageTier);
  }, [preselectedPackageTier]);

  const handleArrivalChange = (newArrival: string) => {
    setArrivalDate(newArrival);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName || !trimmedContact) {
      setError(t.contact.form.errorRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = trimmedContact.replace(/[^\d]/g, '');
    if (!emailRegex.test(trimmedContact) && phoneDigits.length < 7) {
      setError(t.contact.form.errorContact);
      return;
    }

    if (arrivalDate && departureDate && departureDate <= arrivalDate) {
      setError(t.contact.form.errorDates);
      return;
    }

    const f = t.contact.form;
    const nights = diffDaysIso(arrivalDate, departureDate);
    const packageText = f.packageOptions.find((o) => o.id === packageTier)?.label ?? packageTier;
    const tourText = f.tourTypeOptions.find((o) => o.id === tourType)?.label ?? tourType;
    const lines = [
      f.whatsappIntro,
      '',
      `${f.nameLabel}: ${trimmedName}`,
      `${f.contactLabel}: ${trimmedContact}`,
      `${f.arrivalDateLabel}: ${formatEnglishDisplay(arrivalDate)}`,
      `${f.departureDateLabel}: ${formatEnglishDisplay(departureDate)} (${nights} ${f.nightsLabel})`,
      `${f.packageLabel}: ${packageText}`,
      `${f.selectionLabel}: ${tourText}`,
      `${f.adultsLabel}: ${adults}`,
      `${f.childrenLabel}: ${children}`,
    ];
    if (notes.trim()) {
      const notesLabel = f.notesLabel.replace(/\s*\(.*\)\s*$/, '');
      lines.push(`${notesLabel}: ${notes.trim()}`);
    }
    const url = buildWhatsAppUrl(lines.join('\n'));
    setRequestUrl(url);
    openWhatsApp(url);

    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#123E63] text-white rounded-2xl p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-[#0B2536] flex items-center justify-center mx-auto mb-4">
          <Check className="w-6 h-6" aria-hidden="true" />
        </div>
        <h4 className="text-xl font-bold mb-2">{t.contact.form.successTitle}</h4>
        <p className="text-sm text-sky-100/90 leading-relaxed max-w-md mx-auto mb-6">
          {t.contact.form.successBody}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={requestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-sky-50 text-[#123E63] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {t.contact.form.openWhatsAppCta}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setContact('');
              setNotes('');
              if (onSuccessReset) onSuccessReset();
            }}
            className="px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            {t.contact.form.resetCta}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.contact.form.nameLabel}
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.form.namePlaceholder}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#123E63] focus:outline-none focus:ring-2 focus:ring-[#123E63]/20"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.contact.form.contactLabel}
          </label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={t.contact.form.contactPlaceholder}
            required
            dir="ltr"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#123E63] focus:outline-none focus:ring-2 focus:ring-[#123E63]/20"
          />
        </div>
      </div>

      <EnglishDateRangePicker
        arrivalLabel={t.contact.form.arrivalDateLabel}
        departureLabel={t.contact.form.departureDateLabel}
        nightsWord={t.contact.form.nightsLabel}
        doneLabel={t.contact.form.calendarDoneLabel}
        arrivalDate={arrivalDate}
        departureDate={departureDate}
        onChangeArrival={handleArrivalChange}
        onChangeDeparture={setDepartureDate}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.contact.form.packageLabel}
          </label>
          <div
            role="radiogroup"
            aria-label={t.contact.form.packageLabel}
            className="grid grid-cols-2 gap-2"
          >
            {t.contact.form.packageOptions.map((opt) => {
              const isSelected = packageTier === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setPackageTier(opt.id)}
                    className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63] ${
                      isSelected
                        ? opt.id === '5-star'
                          ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0B2536]'
                          : 'bg-[#123E63] border-[#123E63] text-white'
                        : 'bg-white border-slate-300 text-slate-700 hover:border-[#123E63]'
                    }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.contact.form.selectionLabel}
          </label>
          <div
            role="radiogroup"
            aria-label={t.contact.form.selectionLabel}
            className="grid grid-cols-2 gap-2"
          >
            {t.contact.form.tourTypeOptions.map((opt) => {
              const isSelected = tourType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setTourType(opt.id)}
                  className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63] ${
                    isSelected
                      ? 'bg-[#123E63] border-[#123E63] text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-[#123E63]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {tourType === 'family' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {t.contact.form.adultsLabel}
            </label>
            <select
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#123E63] focus:outline-none focus:ring-2 focus:ring-[#123E63]/20 tabular-nums"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="8">8</option>
              <option value="10+">10+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {t.contact.form.childrenLabel}
            </label>
            <select
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#123E63] focus:outline-none focus:ring-2 focus:ring-[#123E63]/20 tabular-nums"
            >
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6+">6+</option>
            </select>
          </div>
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.contact.form.travelersLabel}
          </label>
          <select
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#123E63] focus:outline-none focus:ring-2 focus:ring-[#123E63]/20 tabular-nums"
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="4">4</option>
            <option value="6">6</option>
            <option value="8">8</option>
            <option value="10+">10+</option>
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {t.contact.form.notesLabel}
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.contact.form.notesPlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#123E63] focus:outline-none focus:ring-2 focus:ring-[#123E63]/20"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63] whitespace-nowrap"
      >
        {t.contact.form.submitCta}
      </button>
    </form>
  );
}

interface DestinationsOrbitCarouselProps {
  t: TranslationDictionary;
  onSelectTour: (dest: DestinationItem) => void;
}

function DestinationsOrbitCarousel({ t, onSelectTour }: DestinationsOrbitCarouselProps) {
  const items = t.destinations.items;
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stepBy = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 36) {
      didDragRef.current = true;
      if (dx < 0) {
        stepBy(1);
      } else {
        stepBy(-1);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    }
  };

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

  const cardWidth = isMobile ? 250 : isTablet ? 310 : 370;
  const rx = isMobile ? 145 : isTablet ? 235 : 340;
  const rz = isMobile ? 145 : isTablet ? 190 : 235;
  const stageHeight = isMobile ? 250 : isTablet ? 305 : 355;

  const activeDest = items[activeIndex] ?? items[0];

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label={t.destinations.heading}
      className="focus-visible:outline-none"
    >
      {/* 3D Orbital Stage */}
      <div
        dir="ltr"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartXRef.current = null;
        }}
        style={{
          height: `${stageHeight}px`,
          perspective: '1200px',
          perspectiveOrigin: '50% 24%',
          touchAction: 'pan-y',
        }}
        className="relative w-full mx-auto select-none cursor-grab active:cursor-grabbing overflow-visible"
      >
        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full"
        >
          {items.map((dest, idx) => {
            const rawDiff = (idx - activeIndex + total) % total;
            const offset = rawDiff > total / 2 ? rawDiff - total : rawDiff;
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;

            const angleRad = (offset * 60 * Math.PI) / 180;
            const x = Math.sin(angleRad) * rx;
            const z = (Math.cos(angleRad) - 1) * rz;

            const scale = isActive
              ? 1
              : absOffset === 1
              ? 0.84
              : absOffset === 2
              ? 0.7
              : 0.58;

            const rotateY =
              offset === 0 || absOffset === 3
                ? 0
                : offset > 0
                ? absOffset === 1
                  ? -22
                  : -34
                : absOffset === 1
                ? 22
                : 34;

            const opacity = isActive
              ? 1
              : absOffset === 1
              ? 0.75
              : absOffset === 2
              ? 0.54
              : 0.4;

            const blurPx = isActive
              ? 0
              : absOffset === 1
              ? 1
              : absOffset === 2
              ? 2.2
              : 3.5;

            const zIndex = isActive
              ? 40
              : absOffset === 1
              ? 30
              : absOffset === 2
              ? 20
              : 10;

            return (
              <div
                key={dest.id}
                role="button"
                tabIndex={isActive ? 0 : -1}
                aria-label={dest.title}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => {
                  if (didDragRef.current) {
                    didDragRef.current = false;
                    return;
                  }
                  if (!isActive) {
                    setActiveIndex(idx);
                  } else {
                    onSelectTour(dest);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (!isActive) {
                      setActiveIndex(idx);
                    } else {
                      onSelectTour(dest);
                    }
                  }
                }}
                style={{
                  width: `${cardWidth}px`,
                  left: '50%',
                  top: '50%',
                  transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), -50%, ${z.toFixed(
                    1
                  )}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                  zIndex,
                  transition:
                    'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
                  boxShadow: isActive
                    ? '0 24px 50px -12px rgba(6, 78, 59, 0.24), 0 12px 24px -8px rgba(15, 23, 42, 0.14)'
                    : '0 10px 25px -8px rgba(15, 23, 42, 0.14)',
                }}
                className="absolute rounded-2xl overflow-hidden bg-white border border-slate-200/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <div
                    dir={t.dir}
                    className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white"
                  >
                    <p className="text-[11px] sm:text-xs font-medium text-white/80 mb-0.5 truncate">
                      {dest.subtitle}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight truncate">
                      {dest.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Info & Controls Block Strictly Centered Below the Active Card */}
      <div className="max-w-xl mx-auto text-center mt-5 sm:mt-6 px-2">
        <h3
          style={{ color: activeDest.accentColor }}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight transition-colors duration-500 mb-2.5"
        >
          {activeDest.title}
        </h3>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed min-h-[2.75rem] mb-5">
          {activeDest.shortDescription}
        </p>

        {/* Slide Indicator Dots (Active slide highlighted as elongated accent capsule) */}
        <div
          role="tablist"
          aria-label={t.destinations.dotsLabel}
          className="flex items-center justify-center gap-2 mb-6"
        >
          {items.map((dest, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={dest.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={dest.title}
                onClick={() => setActiveIndex(idx)}
                style={isCurrent ? { backgroundColor: activeDest.accentColor } : undefined}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63] ${
                  isCurrent ? 'w-7' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>

        {/* Bronze-Gold Capsule CTA Button */}
        <div className="flex justify-center mb-5">
          <button
            type="button"
            onClick={() => onSelectTour(activeDest)}
            className="inline-flex items-center justify-center px-9 py-3.5 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#D4AF37] to-[#B8860B] hover:brightness-105 text-[#0B2536] text-sm sm:text-base font-bold shadow-md hover:shadow-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
          >
            {t.destinations.planCta}
          </button>
        </div>

        {/* Circular Prev / Next Arrow Buttons */}
        <div dir="ltr" className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label={t.destinations.prevLabel}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-300 bg-white text-slate-700 hover:border-[#123E63] hover:text-[#123E63] shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label={t.destinations.nextLabel}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-300 bg-white text-slate-700 hover:border-[#123E63] hover:text-[#123E63] shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [activeModalDestId, setActiveModalDestId] = useState<string | null>(null);
  const [selectedTourType, setSelectedTourType] = useState<TourTypeChoice>('family');
  const [selectedPackageTier, setSelectedPackageTier] = useState<PackageTierChoice>('4-star');
  const [routeProgramId, setRouteProgramId] = useState<string | null>(null);
  const [detailsTourId, setDetailsTourId] = useState<string | null>(null);
  const [routeStep, setRouteStep] = useState<number | null>(null);

  const t = TRANSLATIONS[lang];
  const isRtl = t.dir === 'rtl';
  const activeModalDest = activeModalDestId
    ? t.destinations.items.find((d) => d.id === activeModalDestId) ?? null
    : null;

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
    document.title = t.brand;
  }, [lang, t.dir, t.brand]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBookingModalOpen(false);
        setActiveModalDestId(null);
        setMobileMenuOpen(false);
        setRouteProgramId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openBookingWithType = (type: TourTypeChoice = 'family') => {
    setSelectedTourType(type);
    setBookingModalOpen(true);
    setMobileMenuOpen(false);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectPackageTierAndScroll = (tier: PackageTierChoice) => {
    setSelectedPackageTier(tier);
    scrollToContact();
  };

  const whatsappUrl = buildWhatsAppUrl(t.hero.whatsappMessage);

  const routeProgram = routeProgramId
    ? t.packages.items.find((p) => p.id === routeProgramId) ?? null
    : null;
  const routeAllStops = useMemo(
    () => (routeProgramId ? routeStops(routeProgramId) : []),
    [routeProgramId],
  );
  const routeUniqueStops = useMemo(() => Array.from(new Set(routeAllStops)), [routeAllStops]);
  const routeLegs = useMemo(() => (routeProgramId ? stepLegs(routeProgramId) : []), [routeProgramId]);
  const routeActiveLegs = useMemo(
    () => (routeStep !== null ? routeLegs[routeStep] ?? [] : []),
    [routeLegs, routeStep],
  );
  const routeActiveStops = useMemo(
    () =>
      routeProgramId && routeStep !== null
        ? PROGRAM_ROUTES[routeProgramId]?.[routeStep] ?? null
        : null,
    [routeProgramId, routeStep],
  );
  const openRoute = (id: string) => {
    setRouteProgramId(id);
    setRouteStep(null);
  };

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div
      dir={t.dir}
      className={`min-h-screen bg-[#F9FAFB] text-slate-900 ${
        lang === 'ar'
          ? "font-['Cairo','Tajawal',sans-serif]"
          : "font-['Plus_Jakarta_Sans','Manrope',sans-serif]"
      }`}
    >
      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] lg:h-24 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand Logo */}
          <a
            href="#home"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63] rounded-md"
          >
            <img src={LOGO_IMAGE} alt={t.brand} className="h-14 lg:h-20 w-auto" />
          </a>

          {/* Zone 2: Primary Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700"
          >
            {[
              { href: '#home', label: t.nav.home },
              { href: '#destinations', label: t.nav.destinations },
              { href: '#winter', label: t.nav.winter },
              { href: '#packages', label: t.nav.packages },
              { href: '#why-us', label: t.nav.whyUs },
              { href: '#contact', label: t.nav.contact },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-2 text-slate-700 hover:text-[#123E63] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:inset-x-0 after:h-0.5 after:bg-[#D4AF37] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher & Gold Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center bg-slate-100 border border-slate-200/80 rounded-lg p-1"
            >
              {(
                [
                  { code: 'ru', label: 'RU' },
                  { code: 'en', label: 'EN' },
                  { code: 'ar', label: 'العربية' },
                ] as { code: Language; label: string }[]
              ).map((item) => {
                const isActive = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setLang(item.code)}
                    className={`px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63] ${
                      isActive
                        ? 'bg-[#123E63] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openBookingWithType('family')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
            >
              {t.nav.bookNow}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {[
              { href: '#home', label: t.nav.home },
              { href: '#destinations', label: t.nav.destinations },
              { href: '#winter', label: t.nav.winter },
              { href: '#packages', label: t.nav.packages },
              { href: '#why-us', label: t.nav.whyUs },
              { href: '#contact', label: t.nav.contact },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-100 hover:text-[#123E63]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBookingWithType('family')}
                className="w-full py-3 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold transition-colors"
              >
                {t.nav.bookNow}
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative isolate overflow-hidden bg-[#0B2536]">
          <div className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center">
            <ResilientImage
              src={HERO_IMAGE}
              alt={t.hero.headline}
              fallbackTitle={t.brand}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Measured Contrast Scrim */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 ${
                isRtl
                  ? 'bg-gradient-to-l from-[#071A2B]/95 via-[#0A2236]/85 to-[#0B2536]/45'
                  : 'bg-gradient-to-r from-[#071A2B]/95 via-[#0A2236]/85 to-[#0B2536]/45'
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071A2B]/90 via-transparent to-[#071A2B]/40"
            />
            {/* Winter: cool icy tint and falling snow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#0B2536]/45 via-[#0E3447]/10 to-transparent mix-blend-multiply"
            />
            <Snowfall />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
              <div className="max-w-3xl">
                <a
                  href="#winter"
                  className="group inline-flex items-center gap-2 mb-5 rounded-full border border-sky-100/40 bg-sky-100/10 backdrop-blur-sm ps-2 pe-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-sky-100/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-[#0B2536]">
                    <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{t.hero.winterBadge}</span>
                  <DirectionalArrow className="w-3.5 h-3.5 text-[#D4AF37] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </a>

                {/* Clean unboxed editorial kicker (Zero-Pill Rule) */}
                <p className="text-sm sm:text-base font-medium text-[#D4AF37] tracking-wide mb-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                  {t.hero.kicker}
                </p>

                <h1
                  style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
                  className="font-bold text-white leading-[1.16] tracking-tight mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
                >
                  {t.hero.headline}
                </h1>

                <p className="text-base sm:text-lg font-medium text-[#FDE68A] leading-relaxed max-w-2xl mb-9 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
                  {t.hero.subheadline}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#packages"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{t.hero.exploreCta}</span>
                    <DirectionalArrow className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{t.hero.whatsappCta}</span>
                  </a>

                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <Send className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Architectural Highlights Strip */}
          <div className="relative z-10 bg-[#0B2536] border-t border-white/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                {t.hero.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col border-white/15 sm:border-e last:border-e-0 pe-4"
                  >
                    <span className="text-2xl sm:text-3xl font-bold text-[#D4AF37] tabular-nums">
                      {metric.value}
                    </span>
                    <span className="text-xs sm:text-sm text-sky-100/85 mt-1">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Top Destinations — Interactive 3D Orbit Carousel */}
        <section
          id="destinations"
          className="relative isolate py-20 lg:py-24 bg-[#F9FAFB] overflow-x-clip"
        >
          {/* Atmospheric Tian Shan Mountain & Orbital Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <img
              src={DESTINATIONS_BACKDROP_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#F9FAFB] via-[#F9FAFB]/55 to-[#F9FAFB]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_46%,rgba(255,255,255,0.68),transparent_78%)]" />
            <svg
              viewBox="0 0 1200 520"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[460px] opacity-70"
            >
              <ellipse
                cx="600"
                cy="260"
                rx="470"
                ry="120"
                stroke="#123E63"
                strokeOpacity="0.09"
                strokeWidth="1"
              />
              <ellipse
                cx="600"
                cy="260"
                rx="360"
                ry="88"
                stroke="#B8860B"
                strokeOpacity="0.11"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </svg>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <p className="text-sm font-semibold text-[#123E63] mb-2">
                {t.destinations.kicker}
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3"
              >
                {t.destinations.heading}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {t.destinations.subheading}
              </p>
            </div>

            <DestinationsOrbitCarousel
              t={t}
              onSelectTour={(dest) => setActiveModalDestId(dest.id)}
            />
          </div>
        </section>

        {/* Winter Tours */}
        <section
          id="winter"
          className="relative isolate overflow-hidden py-20 lg:py-24 bg-gradient-to-b from-[#0B2536] via-[#0E3447] to-[#0B2536] text-white"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(186,230,253,0.18),transparent_70%)]" />
            {WINTER_FLAKES.map((f, i) => (
              <Snowflake
                key={i}
                className="absolute text-sky-100"
                style={{ top: f.top, left: f.left, width: f.size, height: f.size, opacity: f.opacity }}
              />
            ))}
            <svg
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
              className="absolute bottom-0 inset-x-0 w-full h-40 sm:h-56"
            >
              <path
                d="M0 220 L0 150 L140 80 L230 130 L360 40 L470 120 L560 90 L700 20 L820 110 L930 70 L1060 140 L1180 60 L1300 120 L1440 70 L1440 220 Z"
                fill="#163A57"
                opacity="0.55"
              />
              <path
                d="M0 220 L0 185 L180 140 L320 175 L480 130 L640 170 L800 135 L980 175 L1140 140 L1300 172 L1440 150 L1440 220 Z"
                fill="#0B2536"
              />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-sky-200 mb-2">
                  <Snowflake className="w-4 h-4" aria-hidden="true" />
                  {t.winter.kicker}
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
                >
                  {t.winter.heading}
                </h2>
                <p className="text-base text-sky-100/85 leading-relaxed">{t.winter.subheading}</p>
              </div>
              <div className="inline-flex items-center gap-3 self-start lg:self-auto rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
                <Calendar className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-xs text-sky-100/70">{t.winter.seasonLabel}</p>
                  <p className="text-sm font-bold">{t.winter.seasonValue}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {t.winter.items.map((item) => {
                const Icon = WINTER_ICONS[item.icon];
                return (
                  <article
                    key={item.id}
                    className="group rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-sm p-6 flex flex-col transition-colors hover:bg-white/[0.11] hover:border-[#D4AF37]/50"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-100 to-white text-[#0B2536] flex items-center justify-center mb-5 shadow-lg shadow-sky-950/30">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <p className="text-xs font-medium text-[#D4AF37] mb-3">{item.location}</p>
                    <p className="text-sm text-sky-50/85 leading-relaxed pb-5 mb-5 border-b border-white/10">
                      {item.description}
                    </p>
                    <ul className="space-y-2.5 mb-6 flex-1">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-sky-50/90 leading-relaxed">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-sky-300" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={buildWhatsAppUrl(`${t.winter.whatsappMessage} ${item.title}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        openWhatsApp(buildWhatsAppUrl(`${t.winter.whatsappMessage} ${item.title}`));
                      }}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.winter.cta}</span>
                    </a>
                  </article>
                );
              })}
            </div>

            <p className="relative mt-10 text-center text-sm text-sky-100/75">{t.winter.note}</p>
          </div>
        </section>

        {/* Tour Packages (4-Star & 5-Star) & Tour Programs (5 to 10 Days) — No Prices */}
        <section id="packages" className="py-20 lg:py-24 bg-white border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Two Tour Packages: 4-Star & 5-Star */}
            <div className="mb-16 pb-16 border-b border-slate-200/80">
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-semibold text-[#123E63] mb-2">
                  {t.packages.tiers.kicker}
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3"
                >
                  {t.packages.tiers.heading}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  {t.packages.tiers.subheading}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                {t.packages.tiers.items.map((tier) => {
                  const isFiveStar = tier.id === '5-star';
                  return (
                    <article
                      key={tier.id}
                      className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                        isFiveStar
                          ? 'bg-[#123E63] border-[#123E63] text-white'
                          : 'bg-[#F9FAFB] border-slate-200/90 text-slate-900'
                      }`}
                    >
                      <div>
                        <p
                          className={`text-xs font-semibold mb-2 ${
                            isFiveStar ? 'text-[#D4AF37]' : 'text-[#123E63]'
                          }`}
                        >
                          {tier.kicker}
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                          {tier.title}
                        </h3>
                        <p
                          className={`text-sm leading-relaxed pb-6 mb-6 border-b ${
                            isFiveStar
                              ? 'text-sky-100/90 border-white/15'
                              : 'text-slate-600 border-slate-200'
                          }`}
                        >
                          {tier.subtitle}
                        </p>

                        <ul className="space-y-3.5 mb-8">
                          {tier.features.map((feat) => (
                            <li
                              key={feat}
                              className={`flex items-start gap-3 text-sm leading-relaxed ${
                                isFiveStar ? 'text-sky-50' : 'text-slate-700'
                              }`}
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-1 ${
                                  isFiveStar ? 'text-[#D4AF37]' : 'text-[#123E63]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => selectPackageTierAndScroll(tier.id)}
                        className={`w-full py-3.5 px-5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                          isFiveStar
                            ? 'bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] focus-visible:ring-white'
                            : 'bg-[#123E63] hover:bg-[#0B2536] text-white focus-visible:ring-[#123E63]'
                        }`}
                      >
                        {tier.cta}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#123E63] mb-2">
                {t.packages.kicker}
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3"
              >
                {t.packages.heading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.packages.subheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {t.packages.items.map((pkg) => (
                <TourCard
                  key={pkg.id}
                  pkg={pkg}
                  lang={lang}
                  onDetails={() => setDetailsTourId(pkg.id)}
                  onBook={scrollToContact}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Why Us & Verified Guest Voices */}
        <section
          id="why-us"
          className="py-20 lg:py-24 bg-[#F9FAFB] border-t border-slate-200/70"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
              {/* Architectural Emerald Panel */}
              <div className="lg:col-span-5 bg-[#123E63] text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#D4AF37] mb-3">
                    {t.whyUs.kicker}
                  </p>
                  <h2
                    style={{ textWrap: 'balance' }}
                    className="text-2xl sm:text-3xl font-bold leading-snug mb-4"
                  >
                    {t.whyUs.emeraldPanelTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed">
                    {t.whyUs.emeraldPanelBody}
                  </p>
                </div>

                <div className="pt-8 mt-8 border-t border-white/15">
                  <div className="text-4xl font-bold text-[#D4AF37] tabular-nums">
                    {t.whyUs.emeraldPanelStat}
                  </div>
                  <p className="text-sm text-sky-100/85 mt-1.5">
                    {t.whyUs.emeraldPanelStatLabel}
                  </p>
                </div>
              </div>

              {/* Clean Numbered Editorial Pillars */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <h2
                  style={{ textWrap: 'balance' }}
                  className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3"
                >
                  {t.whyUs.heading}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  {t.whyUs.subheading}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                  {t.whyUs.pillars.map((pillar) => (
                    <div key={pillar.num} className="pt-4 border-t border-slate-200">
                      <span className="block text-sm font-bold text-[#123E63] tabular-nums mb-1.5">
                        {pillar.num}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Adjacent Attributable Guest Proof */}
            <div className="pt-12 border-t border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                {t.whyUs.testimonialsHeading}
              </h3>
              {t.whyUs.testimonials.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8">
                {t.whyUs.testimonials.map((item) => (
                  <blockquote
                    key={item.name}
                    className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col justify-between"
                  >
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                      “{item.quote}”
                    </p>
                    <footer className="pt-4 border-t border-slate-100">
                      <div className="font-bold text-slate-900 text-sm">{item.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {[item.origin, item.trip].filter(Boolean).join(' · ')}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
              )}
              <ReviewForm t={t} hasReviews={t.whyUs.testimonials.length > 0} />
            </div>
          </div>
        </section>

        {/* Contact & Tailor-Made Itinerary Section */}
        <section id="contact" className="py-20 lg:py-24 bg-white border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#123E63] mb-2">
                  {t.contact.kicker}
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4"
                >
                  {t.contact.heading}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  {t.contact.subheading}
                </p>

                <div className="space-y-5 pt-6 border-t border-slate-200 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#123E63] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-slate-900">{t.contact.phoneLabel}</div>
                      <a
                        href={`tel:+${PHONE_NUMBER}`}
                        dir="ltr"
                        className="inline-block text-[#123E63] font-semibold hover:underline mt-0.5 tabular-nums"
                      >
                        {PHONE_DISPLAY}
                      </a>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#123E63]/25 text-[#123E63] text-sm font-semibold hover:bg-[#123E63]/5 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={TELEGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#123E63]/25 text-[#123E63] text-sm font-semibold hover:bg-[#123E63]/5 transition-colors"
                        >
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>Telegram</span>
                        </a>
                        <a
                          href={INSTAGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#123E63]/25 text-[#123E63] text-sm font-semibold hover:bg-[#123E63]/5 transition-colors"
                        >
                          <Instagram className="w-4 h-4" aria-hidden="true" />
                          <span>Instagram</span>
                        </a>
                        <a
                          href={TIKTOK_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#123E63]/25 text-[#123E63] text-sm font-semibold hover:bg-[#123E63]/5 transition-colors"
                        >
                          <TikTokIcon className="w-4 h-4" />
                          <span>TikTok</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#F9FAFB] rounded-2xl border border-slate-200/80 p-6 sm:p-10">
                <InquiryForm
                  t={t}
                  preselectedTourType={selectedTourType}
                  preselectedPackageTier={selectedPackageTier}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Luxury Footer */}
      <footer className="bg-[#0B2536] text-sky-100/85 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5">
              <div className="inline-flex rounded-xl bg-[#FAF7F0] px-4 py-3 mb-4">
                <img src={LOGO_IMAGE} alt={t.brand} className="h-24 w-auto" />
              </div>
              <p className="text-sm text-sky-100/80 leading-relaxed max-w-sm">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-sm font-bold text-white mb-3">{t.footer.quickLinksTitle}</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#home" className="hover:text-[#D4AF37] transition-colors">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#destinations" className="hover:text-[#D4AF37] transition-colors">
                    {t.nav.destinations}
                  </a>
                </li>
                <li>
                  <a href="#winter" className="hover:text-[#D4AF37] transition-colors">
                    {t.nav.winter}
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#D4AF37] transition-colors">
                    {t.nav.packages}
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-[#D4AF37] transition-colors">
                    {t.nav.whyUs}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-sm font-bold text-white mb-3">{t.footer.contactTitle}</h4>
              <ul className="space-y-2 text-sm">
                <li dir="ltr" className="tabular-nums">
                  <a href={`tel:+${PHONE_NUMBER}`} className="hover:text-[#D4AF37] transition-colors">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
                  >
                    <TikTokIcon className="w-4 h-4" />
                    <span>TikTok</span>
                  </a>
                </li>
                <li className="pt-2 flex items-center gap-2 text-xs text-sky-100/75">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{t.hero.metrics[0].label}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-100/70">
            <p>{t.footer.rights}</p>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setLang('ru')}
                  className={`hover:text-white ${lang === 'ru' ? 'text-[#D4AF37] font-bold' : ''}`}
                >
                  RU
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`hover:text-white ${lang === 'en' ? 'text-[#D4AF37] font-bold' : ''}`}
                >
                  EN
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setLang('ar')}
                  className={`hover:text-white ${lang === 'ar' ? 'text-[#D4AF37] font-bold' : ''}`}
                >
                  العربية
                </button>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Destination Tour Program + Booking Modal Dialog */}
      {activeModalDest && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-tour-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalDestId(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-[#F9FAFB]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#123E63] truncate">
                  {activeModalDest.subtitle}
                </p>
                <h3
                  id="dest-tour-modal-title"
                  style={{ color: activeModalDest.accentColor }}
                  className="text-xl sm:text-2xl font-bold truncate"
                >
                  {activeModalDest.programTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalDestId(null)}
                aria-label={t.destinations.modalCloseLabel}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Tour Program Column */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80">
                    <ResilientImage
                      src={activeModalDest.image}
                      alt={activeModalDest.title}
                      fallbackTitle={activeModalDest.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#123E63] mb-1">
                      {t.destinations.modalProgramLabel}
                    </p>
                    <p className="text-xs font-medium text-slate-500 mb-3">
                      {activeModalDest.programDuration}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {activeModalDest.shortDescription}
                    </p>

                    <ul className="space-y-3 pt-4 border-t border-slate-200">
                      {activeModalDest.programItinerary.map((step) => (
                        <li key={step.day} className="text-sm text-slate-700 leading-relaxed">
                          <span className="font-bold text-[#123E63] tabular-nums">
                            {step.day}:
                          </span>{' '}
                          <span>{step.plan}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Booking Form Column */}
                <div className="lg:col-span-7 bg-[#F9FAFB] rounded-xl border border-slate-200/80 p-5 sm:p-6">
                  <h4 className="text-base font-bold text-slate-900 mb-4">
                    {t.destinations.modalBookingLabel}
                  </h4>
                  <InquiryForm
                    key={`${activeModalDest.id}-${lang}`}
                    t={t}
                    preselectedTourType={selectedTourType}
                    preselectedPackageTier={selectedPackageTier}
                    selectedDestinationLabel={`${t.destinations.selectedDestinationPrefix}: ${activeModalDest.title}`}
                    onSuccessReset={() => setActiveModalDestId(null)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Route Map Modal */}
      {detailsTourId && t.packages.items.some((p) => p.id === detailsTourId) && (
        <TourDetailsPage
          pkg={t.packages.items.find((p) => p.id === detailsTourId)!}
          lang={lang}
          others={t.packages.items.filter((p) => p.id !== detailsTourId)}
          onClose={() => setDetailsTourId(null)}
          onOpenOther={(id) => setDetailsTourId(id)}
          onOpenMap={() => openRoute(detailsTourId)}
          onBook={() => {
            setDetailsTourId(null);
            setTimeout(scrollToContact, 50);
          }}
        />
      )}

      {routeProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="route-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRouteProgramId(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/65 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-6xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-200 bg-[#F9FAFB]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#123E63] truncate">{t.packages.route.title}</p>
                <h3 id="route-modal-title" className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
                  {routeProgram.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRouteProgramId(null)}
                aria-label={t.packages.route.closeLabel}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto lg:overflow-hidden flex-1 min-h-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[min(640px,calc(94vh-80px))]">
                {/* Program column */}
                <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col min-h-0 border-t lg:border-t-0 lg:border-e border-slate-200">
                  <div className="bg-[#0B2536] text-white px-5 sm:px-6 py-5">
                    <p className="text-[11px] font-semibold tracking-wider text-[#D4AF37] mb-3">
                      {routeProgram.subtitle}
                    </p>
                    <div className="flex gap-8">
                      <div>
                        <p className="text-2xl font-bold tabular-nums">{routeProgram.durationBadge.replace(/\D+/g, '') || '–'}</p>
                        <p className="text-xs text-sky-100/75">{t.packages.route.daysLabel}</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold tabular-nums">{routeUniqueStops.length}</p>
                        <p className="text-xs text-sky-100/75">{t.packages.route.placesLabel}</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold tabular-nums">
                          ≈{totalKm(routeProgram.id).toLocaleString('en-US')}
                        </p>
                        <p className="text-xs text-sky-100/75">{t.packages.route.kmLabel}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 overflow-x-auto px-5 sm:px-6 py-3 border-b border-slate-200 [scrollbar-width:thin]">
                    {[{ label: t.packages.route.overview, idx: null as number | null }]
                      .concat(routeProgram.itinerary.map((step, i) => ({ label: step.day, idx: i })))
                      .map((tab) => {
                        const active = routeStep === tab.idx;
                        return (
                          <button
                            key={tab.label}
                            type="button"
                            onClick={() => setRouteStep(tab.idx)}
                            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0B2536]'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-[#123E63]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                  </div>

                  <div className="lg:overflow-y-auto flex-1 min-h-0 px-5 sm:px-6 py-4">
                    <p className="text-xs text-slate-500 mb-4">{t.packages.route.note}</p>
                    <ol className="space-y-2">
                      {routeProgram.itinerary.map((step, i) => {
                        const active = routeStep === i;
                        const places = PROGRAM_ROUTES[routeProgram.id]?.[i] ?? [];
                        return (
                          <li key={step.day}>
                            <button
                              type="button"
                              onClick={() => setRouteStep(active ? null : i)}
                              className={`w-full text-start rounded-xl border p-3.5 transition-colors ${
                                active
                                  ? 'border-[#D4AF37] bg-[#FBF6E6]'
                                  : 'border-slate-200 bg-white hover:border-[#123E63]/40'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3 mb-1">
                                <p className="text-xs font-bold text-[#123E63]">{step.day}</p>
                                {(routeLegs[i]?.length ?? 0) > 0 && (
                                  <p className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                                    ≈{routeLegs[i].reduce((sum, l) => sum + l.km, 0)} {t.packages.route.kmUnit}
                                  </p>
                                )}
                              </div>
                              <p className="text-sm text-slate-700 leading-relaxed mb-2">{step.plan}</p>
                              {(routeLegs[i]?.length ?? 0) > 0 && (
                                <ul className="mb-2 space-y-0.5">
                                  {routeLegs[i].map((leg) => (
                                    <li
                                      key={`${leg.from}-${leg.to}`}
                                      className="flex items-center justify-between gap-3 text-[11px] text-slate-500"
                                    >
                                      <span>
                                        {PLACES[leg.from].name[lang]} {isRtl ? '←' : '→'} {PLACES[leg.to].name[lang]}
                                      </span>
                                      <span className="tabular-nums whitespace-nowrap font-semibold">
                                        ≈{leg.km} {t.packages.route.kmUnit}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                              <div className="flex flex-wrap gap-1.5">
                                {places.map((pid) => (
                                  <span
                                    key={pid}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                                  >
                                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#123E63] text-white text-[10px] font-bold tabular-nums">
                                      {routeUniqueStops.indexOf(pid) + 1}
                                    </span>
                                    {PLACES[pid].name[lang]}
                                  </span>
                                ))}
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                    <button
                      type="button"
                      onClick={() => {
                        setRouteProgramId(null);
                        scrollToContact();
                      }}
                      className="mt-5 w-full py-3 px-5 rounded-lg bg-[#D4AF37] hover:bg-[#C39B27] text-[#0B2536] text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
                    >
                      {t.packages.bookTourCta}
                    </button>
                  </div>
                </div>

                {/* Map column */}
                <div className="order-1 lg:order-2 lg:col-span-7 h-72 sm:h-96 lg:h-full bg-[#E5E7EB]">
                  <Suspense fallback={<div className="w-full h-full animate-pulse bg-slate-200" />}>
                    <RouteMap
                      stops={routeAllStops}
                      activeStops={routeActiveStops}
                      activeLegs={routeActiveLegs}
                      kmUnit={t.packages.route.kmUnit}
                      lang={lang}
                      mapLabel={t.packages.route.mapLabel}
                      satelliteLabel={t.packages.route.satelliteLabel}
                    />
                  </Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal Dialog */}
      {bookingModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 id="booking-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900">
                  {t.modal.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{t.modal.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setBookingModalOpen(false)}
                aria-label={t.modal.closeLabel}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123E63]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <InquiryForm
              t={t}
              preselectedTourType={selectedTourType}
              preselectedPackageTier={selectedPackageTier}
              onSuccessReset={() => setBookingModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
