"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, Ruler, ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface ProductCardProps {
  product: Product;
  badgeLabel?: string;
}

export function ProductCard({ product, badgeLabel }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const liked = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const primaryImg = product.images[0] || "/images/homemore-logo.png";
  const secondaryImg = product.images[1] || null;

  return (
    <article className="glaze-card group flex flex-col overflow-hidden rounded-3xl border border-[#2B1C5A]/10 bg-white">
      {/* Visual Plinth */}
      <div className="relative aspect-[4/4.2] overflow-hidden bg-gradient-to-b from-[#FAF6EF] to-[#F4ECE1] p-4">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-contain transition-all duration-500 ${
              secondaryImg
                ? "group-hover:scale-105 group-hover:opacity-0"
                : "group-hover:scale-105"
            }`}
          />
          {secondaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} — нэмэлт харагдац`}
              loading="lazy"
              className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] object-contain opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Top badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isFeatured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2B1C5A] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FAF6EF] shadow-sm">
              <Sparkles className="h-2.5 w-2.5 text-[#E5B53B]" />
              Онцгой
            </span>
          )}
          {badgeLabel && !product.isFeatured && (
            <span className="rounded-full bg-[#E86F2D] px-2.5 py-1 text-[10px] font-semibold text-white">
              {badgeLabel}
            </span>
          )}
          {product.brandName && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#2B1C5A] backdrop-blur-sm">
              {product.brandName}
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Хүслийн жагсаалтад нэмэх"
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-all ${
            liked
              ? "bg-[#D94F3D] text-white"
              : "bg-white/90 text-[#2B1C5A] hover:bg-[#D94F3D] hover:text-white"
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
        </button>

        {/* Quick actions floating pill on desktop hover */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2B1C5A] py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#E86F2D] transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Сагсанд</span>
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Шууд харах"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#2B1C5A] shadow-md hover:bg-[#E5B53B] hover:text-[#1B113B] transition-colors"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Text Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#5E5573]">
            <span className="truncate">{product.categoryName}</span>
            {product.dimensions && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[#4E7C6B]">
                <Ruler className="h-3 w-3" />
                {product.dimensions}
              </span>
            )}
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="mt-1.5 line-clamp-2 block text-sm font-semibold leading-snug text-[#19142B] group-hover:text-[#2B1C5A]"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-[#2B1C5A]/8 pt-3">
          <span className="text-base font-bold text-[#2B1C5A]">
            {formatMnt(effectivePrice)}
          </span>
          {product.salePrice ? (
            <span className="text-xs text-[#5E5573] line-through">
              {formatMnt(product.price)}
            </span>
          ) : (
            <span className="text-[10px] font-medium uppercase tracking-wider text-[#4E7C6B]">
              Бэлэн
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
