"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { BrandItem, CollectionKey, Product } from "@/lib/types";
import { COLLECTION_META, getEffectivePrice } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

interface ShopCatalogClientProps {
  products: Product[];
  brands: BrandItem[];
}

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export function ShopCatalogClient({ products, brands }: ShopCatalogClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCollection = (searchParams.get("collection") as CollectionKey | null) || "all";
  const initialBrand = searchParams.get("brand") ? Number(searchParams.get("brand")) : null;

  const [query, setQuery] = useState(initialQuery);
  const [selectedCollection, setSelectedCollection] = useState<CollectionKey | "all">(
    initialCollection
  );
  const [selectedBrand, setSelectedBrand] = useState<number | null>(initialBrand);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [priceCeiling, setPriceCeiling] = useState<number>(15000000);
  const [visibleCount, setVisibleCount] = useState(24);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCollection !== "all" && p.collectionKey !== selectedCollection) return false;
      if (selectedBrand !== null && p.brandId !== selectedBrand) return false;
      if (getEffectivePrice(p) > priceCeiling) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.brandName || ""} ${p.categoryName} ${p.departmentName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return getEffectivePrice(a) - getEffectivePrice(b);
      if (sortBy === "price-desc") return getEffectivePrice(b) - getEffectivePrice(a);
      if (sortBy === "newest") return b.id - a.id;
      // featured first, then branded ceramics/home pieces
      const fa = a.isFeatured ? 2 : a.brandId ? 1 : 0;
      const fb = b.isFeatured ? 2 : b.brandId ? 1 : 0;
      return fb - fa || b.id - a.id;
    });
  }, [products, query, selectedCollection, selectedBrand, priceCeiling, sortBy]);

  function resetFilters() {
    setQuery("");
    setSelectedCollection("all");
    setSelectedBrand(null);
    setPriceCeiling(15000000);
    setSortBy("featured");
    setVisibleCount(24);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Banner */}
      <div className="rounded-[2rem] border border-[#2B1C5A]/12 bg-[#2B1C5A] p-6 text-[#FAF6EF] sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5B53B]">
          Home&amp;more Full Catalog · {products.length} бүтээгдэхүүн
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          Гэр ахуй &amp; Урлагийн цуглуулга
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#FAF6EF]/80">
          Нидерланд майолика ваар, Дани чулуун таваг, АНУ-ын ширмэн сав, EKO ухаалаг хогийн сав болон
          гадна тохижилтын бүх барааг ангилал, брэнд, үнээр шүүн сонгоорой.
        </p>

        {/* Search & Sort Bar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5573]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(24);
              }}
              placeholder="Нэр, брэнд, SKU кодоор хайх (ж: ваар, Lodge, ORCA, Bloomingville)..."
              className="w-full rounded-full bg-white py-3 pl-11 pr-10 text-sm text-[#19142B] placeholder:text-[#5E5573]/75 focus:outline-none focus:ring-2 focus:ring-[#E5B53B]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5E5573] hover:bg-[#FAF6EF]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Эрэмбэлэх"
            className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white focus:outline-none [&>option]:text-[#19142B]"
          >
            <option value="featured">Онцлох бүтээгдэхүүн</option>
            <option value="price-asc">Үнэ: Бага → Их</option>
            <option value="price-desc">Үнэ: Их → Бага</option>
            <option value="newest">Шинээр нэмэгдсэн</option>
          </select>
        </div>
      </div>

      {/* Collection Pills */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          type="button"
          onClick={() => {
            setSelectedCollection("all");
            setVisibleCount(24);
          }}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
            selectedCollection === "all"
              ? "bg-[#2B1C5A] text-white"
              : "border border-[#2B1C5A]/15 bg-white text-[#19142B] hover:border-[#2B1C5A]"
          }`}
        >
          Бүгд ({products.length})
        </button>
        {COLLECTION_META.map((c) => {
          const active = selectedCollection === c.key;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => {
                setSelectedCollection(c.key);
                setVisibleCount(24);
              }}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "bg-[#2B1C5A] text-white"
                  : "border border-[#2B1C5A]/15 bg-white text-[#19142B] hover:border-[#2B1C5A]"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: c.accentHex }}
              />
              <span>{c.titleMn}</span>
            </button>
          );
        })}
      </div>

      {/* Brand Pills + Price Filter */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2B1C5A]/10 bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E5573]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#E86F2D]" />
            Брэнд:
          </span>
          <button
            type="button"
            onClick={() => setSelectedBrand(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              selectedBrand === null
                ? "bg-[#E86F2D] text-white"
                : "bg-[#FAF6EF] text-[#2B1C5A] hover:bg-[#F2EAE0]"
            }`}
          >
            Бүх брэнд
          </button>
          {brands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setSelectedBrand(selectedBrand === b.id ? null : b.id);
                setVisibleCount(24);
              }}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                selectedBrand === b.id
                  ? "bg-[#2B1C5A] text-white"
                  : "bg-[#FAF6EF] text-[#2B1C5A] hover:bg-[#F2EAE0]"
              }`}
            >
              {b.name} ({b.productCount})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#5E5573]">
          <span>Илэрц: <strong className="text-[#2B1C5A]">{filtered.length}</strong></span>
          {(query || selectedCollection !== "all" || selectedBrand !== null || priceCeiling < 15000000) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-[#D94F3D] hover:underline"
            >
              Шүүлтүүр арилгах
            </button>
          )}
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#2B1C5A]/10 bg-white py-16 text-center">
          <p className="font-display text-2xl font-bold text-[#2B1C5A]">
            Тохирох бүтээгдэхүүн олдсонгүй
          </p>
          <p className="mt-2 text-sm text-[#5E5573]">
            Хайлтын үг эсвэл ангиллын шүүлтүүрээ өөрчлөөд дахин оролдоно уу.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-[#2B1C5A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#E86F2D]"
          >
            Бүх бараа харуулах
          </button>
        </div>
      ) : (
        <>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {filtered.slice(0, visibleCount).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 24)}
                className="inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#E86F2D] transition-colors"
              >
                <span>Дахин 24 бараа ачаалах ({filtered.length - visibleCount} үлдсэн)</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
