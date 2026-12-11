"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play, Ruler, ShoppingBag, Sparkles } from "lucide-react";
import type { OfficialVideo, Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface SpotlightItem {
  product: Product;
  badge: string;
  accentHex: string;
  originNote: string;
}

interface MajolicaHeroProps {
  spotlights: SpotlightItem[];
  flagshipVideo?: OfficialVideo;
  totalProducts: number;
}

export function MajolicaHero({
  spotlights,
  flagshipVideo,
  totalProducts,
}: MajolicaHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { addToCart, setActiveVideo } = useStore();
  const current = spotlights[activeIndex] ?? spotlights[0];

  return (
    <section className="relative overflow-hidden bg-[#FAF6EF]">
      {/* Dynamic subtle ceramic glaze glow driven by active sculptural piece */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full opacity-20 blur-[110px] transition-colors duration-700"
        style={{ backgroundColor: current?.accentHex || "#E86F2D" }}
      />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[#2B1C5A]/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Manifesto + Gallery Image Backdrop Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2B1C5A]/15 bg-white/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2B1C5A] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#E86F2D]" />
                <span>Хүннү Молл F1 · Урлаг ба Гэр Ахуй</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#19142B] sm:text-5xl lg:text-6xl">
                Гэр тань{" "}
                <span className="italic text-[#2B1C5A]">урлагийн галерей</span> мэт
                гэрэлтэг.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5E5573] sm:text-lg">
                Нидерландын <strong className="font-semibold text-[#2B1C5A]">Kersten B.V.</strong>{" "}
                майолика урлагийн ваар, Данийн{" "}
                <strong className="font-semibold text-[#2B1C5A]">Bloomingville</strong> пааландсан
                шаазан, 129 жилийн түүхт <strong className="font-semibold text-[#2B1C5A]">Lodge</strong>{" "}
                ширмэн сав — нийт <strong>{totalProducts}+</strong> онцгой шийдэл нэг дор.
              </p>

              {/* CTA Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3.5 text-sm font-semibold text-[#FAF6EF] shadow-lg shadow-[#2B1C5A]/20 transition-all hover:bg-[#E86F2D]"
                >
                  <span>Цуглуулга үзэх</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {flagshipVideo && (
                  <button
                    type="button"
                    onClick={() => setActiveVideo(flagshipVideo)}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-[#2B1C5A]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#2B1C5A] shadow-xs transition-all hover:border-[#E86F2D] hover:text-[#E86F2D]"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E86F2D] text-white transition-transform group-hover:scale-110">
                      <Play className="h-3 w-3 fill-current ml-0.5" />
                    </span>
                    <span>Танилцуулга бичлэг үзэх</span>
                  </button>
                )}
              </div>
            </motion.div>

            {/* Editorial Architectural Gallery Frame */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="relative mt-8 overflow-hidden rounded-[2rem] border border-[#2B1C5A]/12 bg-[#1B113B] shadow-2xl"
            >
              <div className="relative aspect-[16/9.5] w-full overflow-hidden">
                <img
                  src="/images/hero-gallery.jpg"
                  alt="Home&more — Майолика урлагийн ваар ба Европ интерьер галерей"
                  className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B113B]/75 via-transparent to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 sm:inset-x-6 sm:bottom-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5B53B]">
                      Home&amp;more Curated Living
                    </p>
                    <p className="mt-0.5 font-display text-xl font-bold text-white sm:text-2xl">
                      Амьдрал илүү хялбар боллоо
                    </p>
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl bg-white/15 px-4 py-2 text-white backdrop-blur-md">
                    <div className="text-center">
                      <p className="text-sm font-bold sm:text-base">{totalProducts}+</p>
                      <p className="text-[10px] text-white/80">Бүтээгдэхүүн</p>
                    </div>
                    <div className="h-6 w-px bg-white/25" />
                    <div className="text-center">
                      <p className="text-sm font-bold sm:text-base">6</p>
                      <p className="text-[10px] text-white/80">Олон улсын брэнд</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Museum Plinth Showcase */}
          {current && (
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#2B1C5A]/12 bg-white p-5 shadow-xl sm:p-6">
                {/* Top Label */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white transition-colors duration-500"
                    style={{ backgroundColor: current.accentHex }}
                  >
                    {current.badge}
                  </span>
                  <span className="text-[11px] font-medium text-[#5E5573]">
                    {current.originNote}
                  </span>
                </div>

                {/* Animated Ceramic Pedestal */}
                <div className="relative my-4 flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#FAF6EF] via-[#F6EFE5] to-[#EFE5D7] p-6">
                  <div
                    className="pointer-events-none absolute h-48 w-48 rounded-full opacity-25 blur-3xl transition-colors duration-500"
                    style={{ backgroundColor: current.accentHex }}
                  />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.product.id}
                      initial={{ opacity: 0, scale: 0.9, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: -12 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 flex h-full w-full items-center justify-center"
                    >
                      <Link
                        href={`/products/${current.product.slug}`}
                        className="flex h-full w-full items-center justify-center"
                      >
                        <img
                          src={current.product.images[0]}
                          alt={current.product.name}
                          className="max-h-full max-w-full object-contain drop-shadow-[0_22px_28px_rgba(43,28,90,0.16)] transition-transform duration-500 hover:scale-105"
                        />
                      </Link>
                    </motion.div>
                  </AnimatePresence>

                  {current.product.dimensions && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#2B1C5A] shadow-xs backdrop-blur-sm">
                      <Ruler className="h-3 w-3 text-[#4E7C6B]" />
                      {current.product.dimensions}
                    </span>
                  )}
                </div>

                {/* Active Product Info & Quick Add */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5573]">
                      {current.product.brandName || current.product.categoryName}
                    </p>
                    <Link
                      href={`/products/${current.product.slug}`}
                      className="mt-0.5 line-clamp-1 block font-display text-2xl font-bold text-[#19142B] hover:text-[#E86F2D]"
                    >
                      {current.product.name}
                    </Link>
                    <p className="mt-1 text-lg font-bold text-[#2B1C5A]">
                      {formatMnt(getEffectivePrice(current.product))}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(current.product, 1)}
                    className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#2B1C5A] text-white shadow-md transition-all hover:bg-[#E86F2D]"
                    aria-label="Сагсанд нэмэх"
                  >
                    <ShoppingBag className="h-5 w-5" />
                  </button>
                </div>

                {/* 4-Piece Sculptural Selector Strip */}
                <div className="mt-5 border-t border-[#2B1C5A]/10 pt-4">
                  <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E5573]">
                    Онцгой өнгө төрх сонгох
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {spotlights.map((item, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={item.product.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`group relative overflow-hidden rounded-2xl border p-1.5 transition-all ${
                            active
                              ? "border-[#2B1C5A] bg-[#FAF6EF] ring-2 ring-[#2B1C5A]/20"
                              : "border-[#2B1C5A]/10 bg-white opacity-75 hover:opacity-100"
                          }`}
                        >
                          <div className="aspect-square overflow-hidden rounded-xl bg-[#FAF6EF] p-1">
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <span
                            className="mx-auto mt-1.5 block h-1.5 w-6 rounded-full"
                            style={{ backgroundColor: item.accentHex }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
