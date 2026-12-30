"use client";

import React, { useMemo, useState } from "react";
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  QUICK_SEARCHES,
  STORE_INFO,
  type Product,
  type TabKey,
} from "@/data/catalog";

type ViewKey = "home" | "product" | "schools" | "track" | "wishlist" | "account" | "branches" | "contact";

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: "bestseller", label: "الأكثر مبيعاً" },
  { key: "new", label: "وصل حديثاً" },
  { key: "deals", label: "عروض الأسبوع" },
  { key: "online", label: "حصرياً أونلاين" },
  { key: "tags", label: "تصفية للوسوم" },
];

export default function Storefront() {
  const [view, setView] = useState<ViewKey>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [tab, setTab] = useState<TabKey>("bestseller");
  const [wishlist, setWishlist] = useState<string[]>(["faber-36"]);
  const [cart, setCart] = useState<Array<{ product: Product; qty: number }>>([
    { product: PRODUCTS[0], qty: 1 },
    { product: PRODUCTS[1], qty: 1 },
    { product: PRODUCTS[2], qty: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [schoolSent, setSchoolSent] = useState(false);
  const [trackCode, setTrackCode] = useState("");
  const [trackMessage, setTrackMessage] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchTab = p.tabs.includes(tab) || q.length > 0 || category !== "الكل";
      const matchCat = category === "الكل" || p.category === category;
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
      return matchTab && matchCat && matchQ;
    });
  }, [tab, category, query]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.product.id === product.id);
      if (exists) {
        return prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((i) => (i.product.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  };

  const toggleWish = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  const whatsappUrl = useMemo(() => {
    const lines = cart.map(
      (i) => `- ${i.product.title} × ${i.qty} (${(i.product.price * i.qty).toFixed(2)} ر.س)`
    );
    const body = `مرحباً مكتبة ${STORE_INFO.name}، أود طلب:\n${lines.join("\n")}\nالإجمالي: ${totalPrice.toFixed(
      2
    )} ر.س\nالفرع: ${STORE_INFO.mapsUrl}`;
    return `https://wa.me/${STORE_INFO.whatsappDigits}?text=${encodeURIComponent(body)}`;
  }, [cart, totalPrice]);

  const openProduct = (p: Product) => {
    setSelectedProduct(p);
    setView("product");
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#132A4A]">
      {/* الشريط العلوي */}
      <div className="bg-[#0D1E36] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <span>{STORE_INFO.cityBadge}</span>
          <span className="text-[#F5C451] font-bold">{STORE_INFO.promoBar}</span>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setView("track")} className="hover:underline">
              تتبع الطلب
            </button>
            <button type="button" onClick={() => setView("branches")} className="hover:underline">
              فروعنا
            </button>
            <button type="button" onClick={() => setView("contact")} className="hover:underline">
              اتصل بنا
            </button>
          </div>
        </div>
      </div>

      {/* الهيدر */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={() => setView("home")} className="flex items-center gap-3 text-right">
            <img src={STORE_INFO.logo} alt={STORE_INFO.name} className="h-12 w-12 rounded-xl object-cover border border-[#D49B35]" />
            <div>
              <div className="text-xl font-black text-[#132A4A]">{STORE_INFO.name}</div>
              <div className="text-xs text-slate-500 font-semibold">{STORE_INFO.subtitle}</div>
            </div>
          </button>

          <div className="flex-1 min-w-[250px] max-w-xl">
            <div className="flex rounded-xl border border-slate-300 overflow-hidden bg-slate-50">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن الكتب، الدفاتر، الأدوات المدرسية والمكتبية..."
                className="flex-1 bg-transparent px-4 py-2 text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setQuery("")}
                className="bg-[#132A4A] text-white px-4 text-xs font-bold"
              >
                مسح
              </button>
            </div>
            <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-slate-500">
              <span>عمليات البحث الشائعة:</span>
              {QUICK_SEARCHES.map((s) => (
                <button key={s} type="button" onClick={() => setQuery(s)} className="hover:text-[#132A4A] hover:underline">
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button type="button" onClick={() => setView("account")} className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold">
              حسابي
            </button>
            <button type="button" onClick={() => setView("wishlist")} className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold">
              المفضلة ({wishlist.length})
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#D49B35] text-[#132A4A] text-xs font-black"
            >
              ({totalItems} أصناف - {totalPrice.toFixed(2)} ر.س) السلة
            </button>
          </div>
        </div>

        {/* شريط الأقسام */}
        <nav className="border-t border-slate-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCategory(c);
                  setView("home");
                }}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold ${
                  category === c ? "bg-[#132A4A] text-white" : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {view === "home" && (
          <div className="space-y-8">
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-9 relative overflow-hidden rounded-2xl bg-[#132A4A] text-white p-8 min-h-[270px] flex items-center">
                <img
                  src={STORE_INFO.heroBanner}
                  alt="عروض العودة الدراسية"
                  className="absolute inset-0 h-full w-full object-cover opacity-35"
                />
                <div className="relative z-10 max-w-xl space-y-3">
                  <span className="inline-block rounded-full bg-[#D49B35]/20 border border-[#D49B35]/50 text-[#F5C451] text-xs font-bold px-3 py-1">
                    مكتبة اليوم المشرق — المدينة المنورة
                  </span>
                  <h1 className="text-3xl font-black leading-tight">كل ما تحتاجه للتميز الدراسي والمكتبي</h1>
                  <p className="text-sm text-slate-100">
                    باقات توفيرية متكاملة لجميع المراحل | توصيل فوري داخل المدينة المنورة
                  </p>
                  <a href="#products" className="inline-block rounded-xl bg-[#D49B35] text-[#132A4A] font-black px-5 py-2.5 text-sm">
                    تسوق العروض الآن ←
                  </a>
                </div>
              </div>

              <aside className="lg:col-span-3 rounded-2xl bg-[#132A4A] text-white p-6 flex flex-col justify-between border border-[#D49B35]/40">
                <div className="space-y-2">
                  <h2 className="text-xl font-black text-[#F5C451]">طلبات المدارس والجهات</h2>
                  <p className="text-sm text-slate-200">اطلب تسعيرة فورية للكميات والتوريد</p>
                </div>
                <button
                  type="button"
                  onClick={() => setView("schools")}
                  className="mt-6 rounded-xl bg-[#D49B35] text-[#132A4A] font-black py-2.5 text-sm"
                >
                  طلب تسعيرة
                </button>
              </aside>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-black">تصفح بأشهر العلامات التجارية</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {BRANDS.map((b) => (
                  <button
                    key={b.name}
                    type="button"
                    onClick={() => setQuery(b.query)}
                    className="bg-white border border-slate-200 rounded-xl p-3 text-center hover:border-[#132A4A]"
                  >
                    <div className="text-sm font-black text-[#132A4A]">{b.tag}</div>
                    <div className="text-[11px] text-slate-500 mt-1 truncate">{b.name}</div>
                  </button>
                ))}
              </div>
            </section>

            <section id="products" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-black">اكتشف أفضل اختياراتنا</h2>
                <div className="flex flex-wrap gap-2">
                  {TABS.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setTab(t.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        tab === t.key ? "bg-[#132A4A] text-white" : "bg-white text-slate-700 border"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filtered.map((p) => {
                  const isFav = wishlist.includes(p.id);
                  return (
                    <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between">
                      <div>
                        <div
                          onClick={() => openProduct(p)}
                          className="relative h-44 bg-slate-50 rounded-xl flex items-center justify-center overflow-hidden mb-3 cursor-pointer"
                        >
                          {p.badge && (
                            <span className="absolute top-2 right-2 bg-[#D49B35] text-[#132A4A] text-[11px] font-black px-2 py-0.5 rounded">
                              {p.badge}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWish(p.id);
                            }}
                            className={`absolute top-2 left-2 h-7 w-7 rounded-full border text-xs ${
                              isFav ? "bg-red-50 text-red-600 border-red-200" : "bg-white text-slate-500"
                            }`}
                          >
                            ♥
                          </button>
                          <img src={p.image} alt={p.title} className="h-full w-full object-contain p-2" />
                        </div>
                        <h3 onClick={() => openProduct(p)} className="text-sm font-bold cursor-pointer hover:underline">
                          {p.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">{p.brand}</p>
                        <div className="text-xs text-amber-600 font-bold mt-1">
                          ★ {p.rating} {p.reviewsCount ? `(${p.reviewsCount})` : ""}
                        </div>
                      </div>

                      <div className="mt-4 space-y-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-black">{p.price.toFixed(2)} ر.س</span>
                          {p.oldPrice && <span className="text-xs text-slate-400 line-through">{p.oldPrice.toFixed(2)} ر.س</span>}
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(p)}
                            className="flex-1 rounded-xl bg-[#132A4A] text-white text-xs font-bold py-2.5"
                          >
                            أضف للسلة
                          </button>
                          <button
                            type="button"
                            onClick={() => openProduct(p)}
                            className="rounded-xl border border-slate-300 px-3 text-xs font-bold"
                          >
                            تفاصيل
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl border border-slate-200 p-5 text-center text-sm font-bold">
              <div>توصيل سريع بالمدينة المنورة</div>
              <div>استلام من الفرع في دقائق</div>
              <div>دفع آمن وتقسيط</div>
              <div>ضمان جودة المنتجات</div>
            </section>
          </div>
        )}

        {view === "product" && selectedProduct && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-72 object-contain bg-slate-50 rounded-xl p-4" />
            <div className="space-y-3">
              <button type="button" onClick={() => setView("home")} className="text-xs font-bold text-slate-500 underline">
                ← العودة للمتجر
              </button>
              <h1 className="text-2xl font-black">{selectedProduct.title}</h1>
              <p className="text-sm text-slate-600">{selectedProduct.description}</p>
              <div className="text-xl font-black">{selectedProduct.price.toFixed(2)} ر.س</div>
              <button
                type="button"
                onClick={() => addToCart(selectedProduct)}
                className="rounded-xl bg-[#132A4A] text-white font-bold px-6 py-3 text-sm"
              >
                أضف للسلة
              </button>
            </div>
          </div>
        )}

        {view === "schools" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <button type="button" onClick={() => setView("home")} className="text-xs font-bold underline">
              ← العودة للرئيسية
            </button>
            <h1 className="text-2xl font-black">طلبات المدارس والجهات</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSchoolSent(true);
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
              <input required placeholder="اسم المدرسة أو الجهة" className="border rounded-xl p-3 text-sm" />
              <input required placeholder="رقم الجوال" className="border rounded-xl p-3 text-sm" />
              <textarea placeholder="الأصناف والكميات المطلوبة" className="border rounded-xl p-3 text-sm md:col-span-2" rows={3} />
              <button type="submit" className="rounded-xl bg-[#132A4A] text-white font-bold py-3 text-sm md:col-span-2">
                إرسال طلب التسعيرة
              </button>
            </form>
            {schoolSent && (
              <div className="rounded-xl bg-emerald-50 text-emerald-800 p-3 text-sm font-bold">
                تم تسجيل الطلب — يمكنك التواصل مباشرة عبر واتساب {STORE_INFO.whatsappDisplay}.
              </div>
            )}
          </div>
        )}

        {view === "track" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <button type="button" onClick={() => setView("home")} className="text-xs font-bold underline">
              ← العودة للرئيسية
            </button>
            <h1 className="text-2xl font-black">تتبع الطلب</h1>
            <div className="flex gap-2 flex-wrap">
              <input
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value)}
                placeholder="رقم الطلب (مثال: YM-1042)"
                className="border rounded-xl px-4 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => setTrackMessage(`الطلب ${trackCode || "YM-1042"} قيد التجهيز في فرع المدينة المنورة.`)}
                className="rounded-xl bg-[#132A4A] text-white font-bold px-5 py-2 text-sm"
              >
                بحث
              </button>
            </div>
            {trackMessage && <div className="rounded-xl bg-emerald-50 text-emerald-800 p-3 text-sm font-bold">{trackMessage}</div>}
          </div>
        )}

        {view === "wishlist" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <button type="button" onClick={() => setView("home")} className="text-xs font-bold underline">
              ← العودة للرئيسية
            </button>
            <h1 className="text-2xl font-black">المفضلة</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PRODUCTS.filter((p) => wishlist.includes(p.id)).map((p) => (
                <div key={p.id} className="border rounded-xl p-4 space-y-2">
                  <img src={p.image} alt={p.title} className="h-36 w-full object-contain" />
                  <div className="font-bold text-sm">{p.title}</div>
                  <button type="button" onClick={() => addToCart(p)} className="w-full rounded-xl bg-[#132A4A] text-white py-2 text-xs font-bold">
                    أضف للسلة
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {(view === "account" || view === "branches" || view === "contact") && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <button type="button" onClick={() => setView("home")} className="text-xs font-bold underline">
              ← العودة للرئيسية
            </button>
            <h1 className="text-2xl font-black">
              {view === "account" ? "حسابي" : view === "branches" ? "فروعنا — المدينة المنورة" : "اتصل بنا"}
            </h1>
            <p className="text-sm text-slate-600">واتساب: {STORE_INFO.whatsappDisplay}</p>
            <a href={STORE_INFO.mapsUrl} target="_blank" rel="noreferrer" className="inline-block rounded-xl bg-[#D49B35] text-[#132A4A] font-black px-5 py-2.5 text-sm">
              فتح موقع الفرع على خرائط جوجل
            </a>
          </div>
        )}
      </main>

      <footer className="bg-[#0D1E36] text-slate-200 py-8 mt-12 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div>مكتبة {STORE_INFO.name} — المدينة المنورة | واتساب: {STORE_INFO.whatsappDisplay}</div>
          <div className="flex gap-4">
            <a href={STORE_INFO.mapsUrl} target="_blank" rel="noreferrer" className="text-[#F5C451] font-bold">
              موقع الفرع
            </a>
            <a href={`https://wa.me/${STORE_INFO.whatsappDigits}`} target="_blank" rel="noreferrer" className="text-[#F5C451] font-bold">
              واتساب
            </a>
          </div>
        </div>
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-start">
          <div className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between">
            <div className="space-y-3 overflow-y-auto">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-black text-lg">سلة المشتريات</h3>
                <button type="button" onClick={() => setCartOpen(false)} className="text-xs font-bold text-slate-500">
                  إغلاق ✕
                </button>
              </div>
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between border-b pb-2 text-sm">
                  <div>
                    <div className="font-bold">{item.product.title}</div>
                    <div className="text-xs text-slate-500">{(item.product.price * item.qty).toFixed(2)} ر.س</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => changeQty(item.product.id, -1)} className="h-7 w-7 rounded bg-slate-100 font-black">
                      -
                    </button>
                    <span className="font-bold">{item.qty}</span>
                    <button type="button" onClick={() => changeQty(item.product.id, 1)} className="h-7 w-7 rounded bg-slate-100 font-black">
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between font-black">
                <span>الإجمالي</span>
                <span>{totalPrice.toFixed(2)} ر.س</span>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="block text-center rounded-xl bg-emerald-600 text-white font-black py-3"
              >
                إرسال الطلب عبر واتساب
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
