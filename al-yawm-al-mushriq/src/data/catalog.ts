export const STORE_INFO = {
  name: "اليوم المشرق",
  subtitle: "مكتبة وقرطاسية — المدينة المنورة",
  cityBadge: "توصيل إلى المدينة المنورة | استلام من الفرع",
  promoBar: "عروض العودة الدراسية: خصومات تصل إلى 40% على المستلزمات المكتبية والمدرسية",
  whatsappDigits: "966557914190",
  whatsappDisplay: "0557914190",
  mapsUrl: "https://share.google/O9DLpSvL0Qs8AdOsu",
  logo: "/images/logo.png",
  heroBanner: "/images/hero-banner.png",
};

export const CATEGORIES = [
  "الكل",
  "الكتب والروايات",
  "الأدوات المدرسية",
  "الأدوات المكتبية",
  "الرسم والفنون",
  "الشنط والمستلزمات",
  "الألعاب التعليمية",
  "الملحقات المكتبية",
  "عروض التوفير",
];

export const QUICK_SEARCHES = [
  "دفاتر سلك A4",
  "أقلام حبر",
  "حقائب ظهر",
  "ورق تصوير",
  "ألوان أكريليك",
];

export const BRANDS = [
  { tag: "روكو", name: "روكو Roco", query: "روكو" },
  { tag: "FC", name: "فابر كاستل Faber-Castell", query: "فابر" },
  { tag: "uni", name: "يوني بول Uniball", query: "يوني" },
  { tag: "Canson", name: "كانسون Canson", query: "كانسون" },
  { tag: "hp", name: "إتش بي HP", query: "HP" },
  { tag: "S", name: "ستيدلر Staedtler", query: "ستيدلر" },
  { tag: "rOtring", name: "روترينغ Rotring", query: "روترينغ" },
];

export type TabKey = "bestseller" | "new" | "deals" | "online" | "tags";

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  rating: string;
  reviewsCount?: number;
  price: number;
  oldPrice?: number;
  badge?: string;
  image: string;
  description: string;
  tabs: TabKey[];
}

export const PRODUCTS: Product[] = [
  {
    id: "faber-36",
    title: "علبة ألوان خشبية فابر كاستل (36 لون)",
    brand: "فابر كاستل",
    category: "الرسم والفنون",
    rating: "4.9",
    price: 72.0,
    image: "/images/prod-faber.png",
    description: "ألوان خشبية أصلية عالية الصبغة مناسبة للطلاب والفنانين مع سهولة في البري والدمج.",
    tabs: ["bestseller", "online"],
  },
  {
    id: "bag-school",
    title: "حقيبة ظهر مدرسية مقاومة للماء متعددة الجيوب",
    brand: "روكو",
    category: "الشنط والمستلزمات",
    rating: "4.7",
    price: 129.0,
    oldPrice: 160.0,
    badge: "الأكثر مبيعاً",
    image: "/images/prod-bag.png",
    description: "حقيبة مريحة للظهر مع جيوب منظمة للكتب والدفاتر والملفات.",
    tabs: ["bestseller", "deals"],
  },
  {
    id: "uniball-12",
    title: "طقم أقلام حبر جاف يوني بول (12 قلم)",
    brand: "يوني بول",
    category: "الأدوات المدرسية",
    rating: "4.9",
    price: 28.5,
    image: "/images/prod-uniball.png",
    description: "كتابة سلسة وجفاف سريع دون تلطيخ للاستخدام اليومي والاختبارات.",
    tabs: ["bestseller", "new", "tags"],
  },
  {
    id: "notebooks-a4",
    title: "طقم دفاتر سلك جامعية A4 (6 حبات)",
    brand: "روكو",
    category: "الأدوات المدرسية",
    rating: "4.8",
    reviewsCount: 120,
    price: 54.0,
    oldPrice: 75.0,
    image: "/images/prod-notebooks.png",
    description: "ورق مريح للعين وتجليد سلك متين مناسب للجامعة والمدارس.",
    tabs: ["bestseller", "deals", "new"],
  },
  {
    id: "hp-a4-ream",
    title: "ورق تصوير HP A4 80gsm (500 ورقة)",
    brand: "HP",
    category: "الأدوات المكتبية",
    rating: "4.9",
    price: 24.0,
    image: "/images/prod-hp.png",
    description: "ورق طباعة عالي الجودة للمكاتب والمدارس والجهات الإدارية.",
    tabs: ["bestseller", "online", "tags"],
  },
  {
    id: "canson-sketch",
    title: "دفتر رسم كانسون A3 ورق سميك",
    brand: "كانسون",
    category: "الرسم والفنون",
    rating: "4.8",
    price: 46.0,
    oldPrice: 58.0,
    image: "/images/prod-canson.png",
    description: "مناسب للألوان المائية والرصاص والفحم مع مقاومة للتجعد.",
    tabs: ["new", "deals"],
  },
];
