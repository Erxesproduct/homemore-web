"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Ruler, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [activeImage, setActiveImage] = useState(0);

  const product = quickViewProduct;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#19142B]/70 p-4 backdrop-blur-sm"
          onClick={() => {
            setActiveImage(0);
            setQuickViewProduct(null);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28 }}
            className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#2B1C5A]/15 bg-[#FAF6EF] shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setActiveImage(0);
                setQuickViewProduct(null);
              }}
              aria-label="Хаах"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#2B1C5A] shadow-sm hover:bg-[#2B1C5A] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Gallery side */}
            <div className="flex flex-col justify-between bg-white p-6">
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#FAF6EF] p-4">
                <img
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
                />
              </div>
              {product.images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {product.images.slice(0, 5).map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border p-1 transition-all ${
                        activeImage === idx
                          ? "border-[#E86F2D] ring-2 ring-[#E86F2D]/25"
                          : "border-[#2B1C5A]/12 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info side */}
            <div className="flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {product.brandName && (
                    <span className="rounded-full bg-[#2B1C5A] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {product.brandName}
                    </span>
                  )}
                  <span className="rounded-full bg-[#F2EAE0] px-3 py-1 text-[11px] font-medium text-[#5E5573]">
                    {product.categoryName}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[#19142B] sm:text-3xl">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-[#2B1C5A]">
                    {formatMnt(getEffectivePrice(product))}
                  </span>
                  {product.salePrice && (
                    <span className="text-sm text-[#5E5573] line-through">
                      {formatMnt(product.price)}
                    </span>
                  )}
                </div>

                {product.dimensions && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#4E7C6B]/12 px-3 py-1 text-xs font-medium text-[#4E7C6B]">
                    <Ruler className="h-3.5 w-3.5" />
                    <span>Хэмжээ: {product.dimensions}</span>
                  </div>
                )}

                <p className="mt-4 line-clamp-5 text-sm leading-relaxed text-[#5E5573]">
                  {product.description ||
                    product.shortDescription ||
                    "Хүннү Шоппинг Молл F1 давхарт байрлах Home&more албан ёсны дэлгүүрийн сонгомол бүтээгдэхүүн."}
                </p>

                <p className="mt-3 text-xs text-[#5E5573]">
                  SKU: <span className="font-mono text-[#2B1C5A]">{product.sku}</span>
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, 1);
                      setQuickViewProduct(null);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2B1C5A] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#E86F2D] transition-colors"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Сагсанд нэмэх</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Хадгалах"
                    className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                      isWishlisted(product.id)
                        ? "border-[#D94F3D] bg-[#D94F3D] text-white"
                        : "border-[#2B1C5A]/20 bg-white text-[#2B1C5A] hover:border-[#D94F3D] hover:text-[#D94F3D]"
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted(product.id) ? "fill-current" : ""}`} />
                  </button>
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#2B1C5A]/15 bg-white py-2.5 text-xs font-semibold text-[#2B1C5A] hover:border-[#2B1C5A]"
                >
                  <span>Дэлгэрэнгүй мэдээлэл үзэх</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
