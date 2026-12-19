export interface CompanionPanel {
  eyebrow: string;
  title: string;
  description: string;
  highlights: { label: string; value: string }[];
  ctaLabel: string;
  ctaAction: "booking" | "footer";
}

export interface JourneyChapter {
  id: string;
  indexLabel: string;
  navLabel?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  videoTime: number;
  variant: "hero" | "detail" | "store" | "footer";
  highlights?: { label: string; value: string }[];
  companion?: CompanionPanel;
  ctaLabel?: string;
}

export const BRAND = {
  name: "جواهری دُرّین",
  latinName: "DORRIN FINE JEWELRY",
  tagline: "هنرِ ماندگار در تراشِ نور و سنگ",
  address: "تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸، گالری دُرّین",
  hours: "همه‌روزه ۱۰:۳۰ تا ۲۱:۰۰ (جمعه با تعیین وقت قبلی)",
  phone: "۰۲۱-۲۲۶۵۴۸۹۰",
  phoneHref: "tel:+982122654890",
  instagram: "@dorrin.jewelry",
  instagramUrl: "https://instagram.com/dorrin.jewelry",
};

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "exterior",
    indexLabel: "۰۰",
    eyebrow: "خانه جواهر دُرّین — فرشته",
    title: "جواهری دُرّین",
    subtitle: "گشودنِ درهای بوتیک به دنیای بی‌زمانِ نور و سنگ",
    description:
      "در قلب فرشته، آتلیه دُرّین با الهام از ظرافتِ زرگری و معماری آرامش‌بخش، میزبان آفرینش‌هایی است که برای ماندگاری در لحظه‌های خاص زندگی ساخته شده‌اند.",
    videoTime: 0.0,
    variant: "hero",
    highlights: [
      { label: "نشانی بوتیک", value: "فرشته، خیابان مریم شرقی، پلاک ۱۸" },
      { label: "ساعات پذیرش", value: "همه‌روزه ۱۰:۳۰ تا ۲۱:۰۰" },
    ],
    ctaLabel: "گام نهادن به داخل گالری",
  },
  {
    id: "solitaire-ring",
    indexLabel: "۰۱",
    navLabel: "انگشتر تک‌نگین",
    eyebrow: "آفرینشِ نخست",
    title: "انگشتر تک‌نگین کلاسیک",
    subtitle: "سادگیِ ناب و درخششِ بی‌واسطه",
    description:
      "تراشِ دقیق در چنگک‌های ظریف و رکابی صیقل‌خورده؛ طراحی‌شده برای آنکه نور از تمام زوایا در دل سنگ برقصد.",
    videoTime: 4.5,
    variant: "detail",
    ctaLabel: "نگاهی نزدیک‌تر",
    companion: {
      eyebrow: "هنرِ ساخت — SAVOIR-FAIRE",
      title: "دستانِ استادکار در آتلیه دُرّین",
      description:
        "هر آفرینش حاصلِ ساعت‌ها حوصله و همکاریِ زرگر، مخراج‌کار و پرداخت‌کار است؛ مهارتی که با صبر و وسواس به جواهر جان و احساس می‌بخشد.",
      highlights: [
        { label: "مخراج‌کاری", value: "نصب دستیِ نگین زیر میکروسکوپ" },
        { label: "پرداخت نهایی", value: "جلاکاریِ چندمرحله‌ای با درخشش آینه‌ای" },
      ],
      ctaLabel: "گام نهادن به کارگاه",
      ctaAction: "booking",
    },
  },
  {
    id: "diamond-necklace",
    indexLabel: "۰۲",
    navLabel: "گردنبند و گوشواره",
    eyebrow: "آفرینشِ دوم",
    title: "گردنبند و گوشواره هم‌ست",
    subtitle: "سمفونیِ ردیف‌های برگ‌تراش و آویز اشکی",
    description:
      "چیدمانِ متقارن و سیال بر سینه، همراه با جفت گوشواره هماهنگ که لطافتِ حرکت و نور را هم‌زمان تداعی می‌کند.",
    videoTime: 7.2,
    variant: "detail",
    ctaLabel: "رزرو دیدار خصوصی",
    companion: {
      eyebrow: "سنگ‌شناسی و ذوقِ خانه",
      title: "انتخاب سنگ؛ فراتر از معیارهای فنی",
      description:
        "در گزینش هر گوهر، تنها به اعداد و خلوص بسنده نمی‌کنیم؛ بلکه در پی درخششِ زنده، هماهنگی رنگ و آن شخصیتِ یگانه‌ای هستیم که سنگ را متمایز می‌سازد.",
      highlights: [
        { label: "گزینشِ یگانه", value: "انتخاب تک‌به‌تک سنگ‌ها با چشمِ کارشناس" },
        { label: "شناسنامه اصالت", value: "تضمین کیفیت و اصالت رسمی هر قطعه" },
      ],
      ctaLabel: "مشاوره انتخاب سنگ",
      ctaAction: "booking",
    },
  },
  {
    id: "tennis-bracelet",
    indexLabel: "۰۳",
    navLabel: "دستبند تنیس",
    eyebrow: "آفرینشِ سوم",
    title: "دستبند تنیس و گوشواره آویز",
    subtitle: "توالیِ موزون و لطافتِ نشست بر مچ",
    description:
      "پیوندی انعطاف‌پذیر و یکدست از سنگ‌های هم‌تراز، در کنار گوشواره‌های اشکیِ ظریف برای درخششِ روزمره تا شب‌های رسمی.",
    videoTime: 10.2,
    variant: "detail",
    ctaLabel: "درخواست مشاهده",
    companion: {
      eyebrow: "خدمات اختصاصی و نگهداری",
      title: "همراهیِ همیشگی با جواهرِ شما",
      description:
        "آفرینش‌های دُرّین برای نسل‌ها ساخته می‌شوند. از تنظیم اندازه و حکاکیِ شخصی تا شست‌وشو و احیای درخشش اولیه، مشاوران ما در کنار شما هستند.",
      highlights: [
        { label: "شخصی‌سازی", value: "تنظیم دقیق سایز و حکاکیِ اختصاصی" },
        { label: "احیای درخشش", value: "سرویس دوره‌ای و بررسی سلامت قفل‌ها" },
      ],
      ctaLabel: "نشانی و تماس بوتیک",
      ctaAction: "footer",
    },
  },
  {
    id: "boutique-info",
    indexLabel: "۰۴",
    navLabel: "درباره گالری",
    eyebrow: "جهانِ دُرّین — خدمات و بوتیک",
    title: "مهمانِ تالار خصوصی دُرّین باشید",
    subtitle: "مشاوره تخصصی، طراحی سفارشی و پذیرایی اختصاصی",
    description:
      "مشاوران اختصاصی ما در بوتیک فرشته آماده‌اند تا در فضایی آرام، شما را در انتخاب سنگ، سفارش ساخت جواهرات اختصاصی و خدمات نگهداری راهنمایی کنند.",
    videoTime: 12.8,
    variant: "store",
    highlights: [
      { label: "طراحی اختصاصی", value: "خلق قطعه یگانه بر اساس داستان شما" },
      { label: "ارسال و ضمانت", value: "تحویل بیمه‌شده با شناسنامه اصالت" },
      { label: "بازدید خصوصی", value: "رزرو وقت اختصاصی در تالار فرشته" },
    ],
    ctaLabel: "تعیین وقت بازدید خصوصی",
  },
  {
    id: "evening-salon",
    indexLabel: "۰۵",
    eyebrow: "تالار خصوصی گالری دُرّین",
    title: "گالری دُرّین — فرشته",
    subtitle: "مشاوره تخصصی انتخاب سنگ، طراحی سفارشی و شناسنامه اصالت",
    description:
      "برای مشاهده نزدیکِ قطعات، پذیرای حضور شما در تالار خصوصی دُرّین هستیم.",
    videoTime: 15.55,
    variant: "footer",
    ctaLabel: "رزرو وقت بازدید خصوصی",
  },
];
