import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, MapPin, Phone, ShieldCheck, Sparkles, Truck } from "lucide-react";
import {
  COLLECTION_META,
  CURATED_ROOM_LOOKS,
  getAllProducts,
  getBestsellers,
  getBrands,
  getCollectionCount,
  getFeaturedProducts,
  getOfficialVideos,
  getProductById,
  getShopMeta,
  getStories,
} from "@/lib/catalog";
import { MajolicaHero } from "@/components/MajolicaHero";
import { ProductCard } from "@/components/ProductCard";
import { RoomStylerSection, type HydratedRoomLook } from "@/components/RoomStylerSection";
import { VideoCinemaSection } from "@/components/VideoCinemaSection";
import { GalleryReveal } from "@/components/GalleryReveal";
import type { Product } from "@/lib/types";

export default function HomePage() {
  const shop = getShopMeta();
  const allProducts = getAllProducts();
  const featured = getFeaturedProducts();
  const bestsellers = getBestsellers();
  const brands = getBrands();
  const videos = getOfficialVideos();
  const stories = getStories();

  // Pick 4 iconic sculptural & glazed hero pieces verified in catalog
  const spotlightSpecs = [
    {
      id: 777861,
      badge: "Майолика Жүрж",
      accentHex: "#E86F2D",
      originNote: "Kersten B.V. · Нидерланд",
    },
    {
      id: 777856,
      badge: "Шүрэн Хавч",
      accentHex: "#D94F3D",
      originNote: "Kersten B.V. · Нидерланд",
    },
    {
      id: 777831,
      badge: "Ногоон Яст Мэлхий",
      accentHex: "#4E7C6B",
      originNote: "Kersten B.V. · 24×24×41.5 см",
    },
    {
      id: 783456,
      badge: "Latina Чулуун Паалан",
      accentHex: "#5D8070",
      originNote: "Bloomingville · Дани",
    },
  ];

  const spotlights = spotlightSpecs
    .map((s) => {
      const product = getProductById(s.id);
      return product ? { ...s, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const hydratedLooks: HydratedRoomLook[] = CURATED_ROOM_LOOKS.map((look) => ({
    ...look,
    products: look.productIds
      .map((id) => getProductById(id))
      .filter((p): p is Product => Boolean(p)),
  }));

  const flagshipVideo = videos.find((v) => v.isFlagship) ?? videos[0];
  const lodgeStory = stories[0];

  return (
    <div className="bg-[#FAF6EF]">
      {/* 1. Bespoke Majolica Art Gallery Hero */}
      <MajolicaHero
        spotlights={spotlights}
        flagshipVideo={flagshipVideo}
        totalProducts={allProducts.length}
      />

      {/* 2. International Brand Houses Marquee */}
      <section className="overflow-hidden border-y border-[#2B1C5A]/10 bg-[#2B1C5A] py-3.5 text-[#FAF6EF]">
        <div className="animate-marquee flex items-center gap-10">
          {[...brands, ...brands, ...brands].map((b, idx) => (
            <Link
              key={`${b.id}-${idx}`}
              href={`/shop?brand=${b.id}`}
              className="flex shrink-0 items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF6EF]/90 hover:text-[#E5B53B] transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E86F2D]" />
              <span>{b.name}</span>
              <span className="text-[10px] font-normal tracking-normal text-[#FAF6EF]/55">
                {b.origin}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Sculptural Ceramics Spotlight (Featured Kersten B.V.) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GalleryReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F2D]">
                Sculptural Majolica Gallery
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#19142B] sm:text-5xl">
                Харсан хүн бүрийг гайхшруулах{" "}
                <span className="italic text-[#2B1C5A]">содон ваарнууд</span>
              </h2>
            </div>
            <Link
              href="/shop?collection=majolica-decor"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#2B1C5A]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#2B1C5A] hover:border-[#E86F2D] hover:text-[#E86F2D] transition-colors"
            >
              <span>Бүх декор үзэх</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </GalleryReveal>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {featured.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. 6 Curated Ceramic-Toned Collections Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <GalleryReveal>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4E7C6B]">
              Six Living Worlds
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#19142B] sm:text-5xl">
              Таны гэрийн <span className="italic text-[#2B1C5A]">зургаан ертөнц</span>
            </h2>
          </div>
        </GalleryReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTION_META.map((col) => {
            const count = getCollectionCount(col.key);
            const samples = allProducts
              .filter((p) => p.collectionKey === col.key && p.images.length > 0)
              .slice(0, 3);
            return (
              <Link
                key={col.key}
                href={`/shop?collection=${col.key}`}
                className="glaze-card group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#2B1C5A]/10 p-6"
                style={{ backgroundColor: col.surfaceHex }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-bold uppercase tracking-[0.2em]"
                      style={{ color: col.accentHex }}
                    >
                      {col.eyebrowEn}
                    </span>
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#2B1C5A]">
                      {count} бараа
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#19142B] group-hover:text-[#2B1C5A]">
                    {col.titleMn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E5573]">
                    {col.subtitleMn}
                  </p>
                </div>

                {/* 3 Product Thumbnails on White Plinths */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {samples.map((p) => (
                    <div
                      key={p.id}
                      className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-xs"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B1C5A] group-hover:text-[#E86F2D]">
                  <span>Цуглуулга нээх</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Official Home&more Video Cinema */}
      <VideoCinemaSection videos={videos} />

      {/* 6. Interactive Room Styler */}
      <RoomStylerSection looks={hydratedLooks} />

      {/* 7. International Brand Houses + Official 129-Year Lodge Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GalleryReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F2D]">
                Official Brand Partners
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#19142B] sm:text-5xl">
                Дэлхийн <span className="italic text-[#2B1C5A]">сонгодог брэндүүд</span>
              </h2>
            </div>
            <Link
              href="/brands"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#2B1C5A]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#2B1C5A] hover:border-[#2B1C5A]"
            >
              <span>Бүх брэнд танилцах</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </GalleryReveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/shop?brand=${brand.id}`}
              className="glaze-card group flex flex-col justify-between rounded-3xl border border-[#2B1C5A]/10 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-28 items-center justify-start overflow-hidden">
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-11 max-w-full object-contain"
                      />
                    ) : (
                      <span className="font-display text-xl font-bold text-[#2B1C5A]">
                        {brand.name}
                      </span>
                    )}
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: brand.accent }}
                  >
                    {brand.productCount} бараа
                  </span>
                </div>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5573]">
                  {brand.origin}
                </p>
                <p className="mt-1 text-sm text-[#19142B]/85">{brand.taglineMn}</p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {brand.previewImages.slice(0, 3).map((img) => (
                  <div
                    key={img}
                    className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[#FAF6EF] p-1.5"
                  >
                    <img
                      src={img}
                      alt={brand.name}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>

        {/* Official Lodge 129-Year Heritage Feature */}
        {lodgeStory && (
          <div className="mt-10 grid overflow-hidden rounded-[2rem] border border-[#2B1C5A]/12 bg-[#2B1C5A] text-white lg:grid-cols-12">
            <div className="relative min-h-[240px] lg:col-span-5">
              <img
                src="/images/outdoor-craft.jpg"
                alt={lodgeStory.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E86F2D] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                <Flame className="h-3.5 w-3.5" />
                <span>Home&amp;more Түүх · АНУ 1896</span>
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                {lodgeStory.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF6EF]/80 sm:text-base">
                {lodgeStory.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/shop?brand=5122"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E5B53B] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1B113B] hover:bg-white transition-colors"
                >
                  <span>Lodge ширмэн сав үзэх</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 8. Bestsellers Showcase */}
      <section className="border-t border-[#2B1C5A]/10 bg-white/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4E7C6B]">
                Curated Bestsellers
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#19142B] sm:text-5xl">
                Хамгийн их <span className="italic text-[#2B1C5A]">эрэлттэй бүтээгдэхүүнүүд</span>
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B1C5A] hover:text-[#E86F2D]"
            >
              <span>Бүх {allProducts.length} бараа</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {bestsellers.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} badgeLabel="Эрэлттэй" />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Hunnu Shopping Mall Flagship Showroom & Trust Bar */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid overflow-hidden rounded-[2rem] border border-[#2B1C5A]/12 bg-white shadow-xl lg:grid-cols-12">
          <div className="relative min-h-[260px] lg:col-span-6">
            <img
              src="/images/showroom-hunnu.jpg"
              alt="Home&more Хүннү Шоппинг Молл F1 давхар шоурум"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#2B1C5A]/8 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2B1C5A]">
              <Sparkles className="h-3.5 w-3.5 text-[#E86F2D]" />
              <span>Flagship Gallery Showroom</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-[#19142B] sm:text-4xl">
              Хүннү Шоппинг Молл · F1 давхарт бодитоор ирж үзээрэй
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5573]">
              Майолика ваарны гялгар паалан, Bloomingville чулуун тавагны өвөрмөц бүтэц, Lodge ширмэн
              савны жин ба чанарыг манай шоурумд ирж мэдрээрэй. Онлайн захиалгаа дэлгүүрээс{" "}
              <strong className="text-[#4E7C6B]">0₮ үнэгүй</strong> очиж авах боломжтой.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-[#19142B]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E86F2D]" />
                <span>{shop.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#2B1C5A]" />
                <span>{shop.phone} · Өдөр бүр 10:00 – 21:00</span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/showroom"
                className="inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E86F2D] transition-colors"
              >
                <span>Шоурум дэлгэрэнгүй</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/delivery"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B1C5A]/20 px-5 py-3 text-xs font-semibold text-[#2B1C5A] hover:border-[#2B1C5A]"
              >
                <span>Хүргэлт &amp; QPay</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Service Pillars */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-3xl border border-[#2B1C5A]/10 bg-white p-5">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#E86F2D]" />
            <div>
              <h3 className="text-sm font-bold text-[#2B1C5A]">Улаанбаатар &amp; Орон нутаг</h3>
              <p className="mt-1 text-xs text-[#5E5573]">
                Ажлын 1–3 өдөрт найдвартай хүргэнэ (11,000₮). Хүннү Молл F1-ээс үнэгүй авах боломжтой.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-3xl border border-[#2B1C5A]/10 bg-white p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4E7C6B]" />
            <div>
              <h3 className="text-sm font-bold text-[#2B1C5A]">QPay &amp; eBarimt НӨАТ</h3>
              <p className="mt-1 text-xs text-[#5E5573]">
                Бүх банкны QPay апп, дансны шилжүүлэг болон хувь хүн / байгууллагын НӨАТ-ийн баримттай.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-3xl border border-[#2B1C5A]/10 bg-white p-5">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#2B1C5A]" />
            <div>
              <h3 className="text-sm font-bold text-[#2B1C5A]">Албан ёсны Европ &amp; АНУ брэнд</h3>
              <p className="mt-1 text-xs text-[#5E5573]">
                Kersten B.V., Bloomingville, Lodge, EKO, ORCA, Barska албан ёсны баталгаат бүтээгдэхүүн.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
