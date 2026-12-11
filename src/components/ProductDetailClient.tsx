"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Phone,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted, setCartDrawerOpen } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );

  const liked = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const images = product.images.length > 0 ? product.images : ["/images/homemore-logo.png"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#5E5573]">
        <Link href="/" className="hover:text-[#2B1C5A]">
          Нүүр
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-[#2B1C5A]">
          Бүх бараа
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/shop?collection=${product.collectionKey}`} className="hover:text-[#2B1C5A]">
          {product.categoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate font-medium text-[#2B1C5A]">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Image Gallery */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-[#2B1C5A]/10 bg-white p-6 shadow-sm">
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-[#FAF6EF] p-6">
              <img
                src={images[activeImage] || images[0]}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-18 w-18 shrink-0 overflow-hidden rounded-2xl border bg-[#FAF6EF] p-1.5 transition-all ${
                      activeImage === idx
                        ? "border-[#E86F2D] ring-2 ring-[#E86F2D]/25"
                        : "border-[#2B1C5A]/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {product.brandName && (
                <Link
                  href={`/shop?brand=${product.brandId}`}
                  className="rounded-full bg-[#2B1C5A] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-[#E86F2D] transition-colors"
                >
                  {product.brandName}
                </Link>
              )}
              <span className="rounded-full bg-[#F2EAE0] px-3.5 py-1 text-xs font-medium text-[#5E5573]">
                {product.categoryName}
              </span>
              {product.isFeatured && (
                <span className="rounded-full bg-[#E86F2D]/15 px-3 py-1 text-xs font-semibold text-[#E86F2D]">
                  Онцлох бүтээгдэхүүн
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#19142B] sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-4">
              <span className="font-display text-4xl font-bold text-[#2B1C5A]">
                {formatMnt(effectivePrice)}
              </span>
              {product.salePrice && (
                <span className="text-lg text-[#5E5573] line-through">
                  {formatMnt(product.price)}
                </span>
              )}
            </div>

            {/* Meta Badges */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-[#2B1C5A]/12 bg-white px-3 py-1 text-[#5E5573]">
                SKU: <strong className="font-mono text-[#2B1C5A]">{product.sku}</strong>
              </span>
              {product.dimensions && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4E7C6B]/12 px-3 py-1 font-medium text-[#4E7C6B]">
                  <Ruler className="h-3.5 w-3.5" />
                  Хэмжээ: {product.dimensions}
                </span>
              )}
              {product.stock > 0 && (
                <span className="rounded-full bg-[#4E7C6B]/12 px-3 py-1 font-semibold text-[#4E7C6B]">
                  Хүннү Молл F1-д бэлэн
                </span>
              )}
            </div>

            {/* Options */}
            {product.options.length > 0 && (
              <div className="mt-6 space-y-3">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5573]">
                      {opt.name}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {opt.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setSelectedOption(val)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                            selectedOption === val
                              ? "border-[#2B1C5A] bg-[#2B1C5A] text-white"
                              : "border-[#2B1C5A]/15 bg-white text-[#19142B] hover:border-[#2B1C5A]"
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="mt-6 rounded-3xl border border-[#2B1C5A]/10 bg-white p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2B1C5A]">
                Бүтээгдэхүүний мэдээлэл
              </h2>
              <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-[#5E5573]">
                {product.description ||
                  product.shortDescription ||
                  "Home&more Mongolia албан ёсны дэлгүүрийн онцгой сонголт. Барааны дэлгэрэнгүй мэдээллийг 7777-2121 дугаараар тодруулан захиалаарай."}
              </p>
            </div>

            {/* Quantity & Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-[#2B1C5A]/20 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Хасах"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#FAF6EF]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-[#19142B]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Нэмэх"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#FAF6EF]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, quantity, selectedOption);
                  setCartDrawerOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2B1C5A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2B1C5A]/20 hover:bg-[#E86F2D] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Сагсанд нэмэх · {formatMnt(effectivePrice * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хүслийн жагсаалтад нэмэх"
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                  liked
                    ? "border-[#D94F3D] bg-[#D94F3D] text-white"
                    : "border-[#2B1C5A]/20 bg-white text-[#2B1C5A] hover:border-[#D94F3D] hover:text-[#D94F3D]"
                }`}
              >
                <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Delivery & Policy Cards */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#2B1C5A]/10 bg-white p-3.5 text-xs">
                <Truck className="h-4 w-4 text-[#E86F2D]" />
                <p className="mt-1.5 font-bold text-[#2B1C5A]">Хүргэлт 11,000₮</p>
                <p className="mt-0.5 text-[#5E5573]">Ажлын 1–3 өдөрт хүргэнэ</p>
              </div>
              <div className="rounded-2xl border border-[#2B1C5A]/10 bg-white p-3.5 text-xs">
                <MapPin className="h-4 w-4 text-[#4E7C6B]" />
                <p className="mt-1.5 font-bold text-[#2B1C5A]">Шоурумээс 0₮</p>
                <p className="mt-0.5 text-[#5E5573]">Хүннү Молл F1 давхар</p>
              </div>
              <div className="rounded-2xl border border-[#2B1C5A]/10 bg-white p-3.5 text-xs">
                <ShieldCheck className="h-4 w-4 text-[#2B1C5A]" />
                <p className="mt-1.5 font-bold text-[#2B1C5A]">QPay &amp; eBarimt</p>
                <p className="mt-0.5 text-[#5E5573]">НӨАТ-ийн баримттай</p>
              </div>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-[#5E5573]">
              <Phone className="h-3.5 w-3.5 text-[#E86F2D]" />
              <span>Барааны дэлгэрэнгүй зөвлөгөө: 7777-2121 (Өдөр бүр 10:00–21:00)</span>
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#2B1C5A]/10 pt-12">
          <h2 className="font-display text-3xl font-bold text-[#19142B]">
            Ижил төрлийн <span className="italic text-[#2B1C5A]">онцгой саналууд</span>
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
