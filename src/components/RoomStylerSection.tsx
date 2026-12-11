"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export interface HydratedRoomLook {
  id: string;
  titleMn: string;
  subtitleMn: string;
  moodColor: string;
  backdropImage: string;
  descriptionMn: string;
  products: Product[];
}

export function RoomStylerSection({ looks }: { looks: HydratedRoomLook[] }) {
  const [selectedId, setSelectedId] = useState(looks[0]?.id || "");
  const { addToCart, addBundleToCart } = useStore();
  const active = looks.find((l) => l.id === selectedId) ?? looks[0];

  if (!active) return null;

  const bundleTotal = active.products.reduce((sum, p) => sum + getEffectivePrice(p), 0);

  return (
    <section className="gallery-grid-bg border-y border-[#2B1C5A]/10 bg-[#F2EAE0]/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Room Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F2D]">
              Curated Interior Styler
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#19142B] sm:text-5xl">
              Өрөөгөөр <span className="italic text-[#2B1C5A]">зохиомжлох</span> санаа
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {looks.map((look) => {
              const isSelected = look.id === active.id;
              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setSelectedId(look.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                    isSelected
                      ? "bg-[#2B1C5A] text-white shadow-md"
                      : "border border-[#2B1C5A]/15 bg-white text-[#19142B] hover:border-[#2B1C5A]"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: look.moodColor }}
                  />
                  <span>{look.titleMn.split(" · ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Room Canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-8 grid gap-6 lg:grid-cols-12"
          >
            {/* Visual Mood Frame */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#2B1C5A]/12 bg-[#1B113B] lg:col-span-5">
              <img
                src={active.backdropImage}
                alt={active.titleMn}
                className="h-full min-h-[280px] w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B113B]/92 via-[#1B113B]/35 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-white">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                  style={{ backgroundColor: active.moodColor }}
                >
                  <Sparkles className="h-3 w-3" />
                  {active.subtitleMn}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  {active.titleMn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {active.descriptionMn}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                  <div>
                    <p className="text-[11px] text-white/75">
                      Зохиомжийн {active.products.length} бүтээгдэхүүн
                    </p>
                    <p className="font-display text-xl font-bold text-[#E5B53B]">
                      {formatMnt(bundleTotal)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addBundleToCart(active.products, active.titleMn)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E86F2D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#D94F3D] transition-colors"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Багцаар сагслах</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 4 Matched Real Products */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {active.products.map((product) => (
                <div
                  key={product.id}
                  className="glaze-card flex flex-col justify-between rounded-3xl border border-[#2B1C5A]/10 bg-white p-3.5 sm:p-4"
                >
                  <div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex aspect-[4/3.6] items-center justify-center overflow-hidden rounded-2xl bg-[#FAF6EF] p-3"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
                      />
                    </Link>
                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[#5E5573]">
                      {product.brandName || product.categoryName}
                    </p>
                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-0.5 line-clamp-2 block text-sm font-semibold text-[#19142B] hover:text-[#E86F2D]"
                    >
                      {product.name}
                    </Link>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#2B1C5A]/8 pt-3">
                    <span className="text-sm font-bold text-[#2B1C5A] sm:text-base">
                      {formatMnt(getEffectivePrice(product))}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      aria-label="Сагсанд нэмэх"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2B1C5A] text-white hover:bg-[#E86F2D] transition-colors"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B1C5A] hover:text-[#E86F2D] transition-colors"
          >
            <span>Бүх 630 бүтээгдэхүүнээс өөрийн зохиомжоо бүтээх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
