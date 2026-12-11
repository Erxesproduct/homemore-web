import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Flame } from "lucide-react";
import { getBrands, getStories } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Олон улсын брэндүүд",
  description:
    "Home&more Mongolia албан ёсны брэндүүд: Kersten B.V., Bloomingville, Lodge Cast Iron, EKO, ORCA, Barska.",
};

export default function BrandsPage() {
  const brands = getBrands();
  const stories = getStories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="rounded-[2rem] bg-[#2B1C5A] p-8 text-[#FAF6EF] sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5B53B]">
          International Brand Houses
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
          Дэлхийн шилдэг <span className="italic text-[#E5B53B]">гэр ахуйн брэндүүд</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF6EF]/80 sm:text-base">
          Home&amp;more нь Нидерланд, Дани, АНУ-ын ур хийц, чанараараа дэлхийд танигдсан брэндүүдийн
          албан ёсны цуглуулгыг Монголын хэрэглэгчдэд хүргэдэг.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="glaze-card flex flex-col justify-between rounded-[2rem] border border-[#2B1C5A]/10 bg-white p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-14 w-36 items-center">
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="max-h-14 max-w-full object-contain"
                    />
                  ) : (
                    <span className="font-display text-2xl font-bold text-[#2B1C5A]">
                      {brand.name}
                    </span>
                  )}
                </div>
                <span
                  className="rounded-full px-3.5 py-1 text-xs font-semibold text-white"
                  style={{ backgroundColor: brand.accent }}
                >
                  {brand.productCount} бүтээгдэхүүн
                </span>
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#5E5573]">
                {brand.origin}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#19142B]">
                {brand.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5573]">{brand.taglineMn}</p>

              <div className="mt-5 grid grid-cols-4 gap-2.5">
                {brand.previewImages.map((img) => (
                  <div
                    key={img}
                    className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#FAF6EF] p-2"
                  >
                    <img
                      src={img}
                      alt={brand.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Link
                href={`/shop?brand=${brand.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E86F2D] transition-colors"
              >
                <span>{brand.name} цуглуулга үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Heritage Stories */}
      {stories.map((story) => (
        <article
          key={story.id}
          className="mt-12 grid overflow-hidden rounded-[2rem] border border-[#2B1C5A]/12 bg-white shadow-sm lg:grid-cols-12"
        >
          <div className="relative min-h-[240px] lg:col-span-5">
            <img
              src="/images/outdoor-craft.jpg"
              alt={story.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#D94F3D]/12 px-3.5 py-1 text-xs font-semibold text-[#D94F3D]">
              <Flame className="h-3.5 w-3.5" />
              <span>Брэндийн түүх</span>
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#19142B]">{story.title}</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#5E5573]">
              {story.body}
            </p>
            <div className="mt-6">
              <Link
                href="/shop?brand=5122"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B1C5A] hover:text-[#E86F2D]"
              >
                <span>Lodge Cast Iron бүтээгдэхүүнүүд үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
