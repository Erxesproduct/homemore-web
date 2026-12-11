"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Film,
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { COLLECTION_META, formatMnt, getAllProducts, getEffectivePrice } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "/", label: "Нүүр" },
  { href: "/shop", label: "Бүх бараа" },
  { href: "/brands", label: "Брэндүүд" },
  { href: "/videos", label: "Бичлэгүүд" },
  { href: "/showroom", label: "Шоурум" },
  { href: "/delivery", label: "Хүргэлт" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return getAllProducts()
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.brandName && p.brandName.toLowerCase().includes(q)) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <>
      {/* Top Announcement Ribbon */}
      <div className="bg-[#2B1C5A] text-[#FAF6EF] text-[11px] sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 truncate">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E5B53B]" />
            <span className="truncate font-medium tracking-wide">
              Хүннү Шоппинг Молл · F1 давхар · Европ декор &amp; 630+ гэр ахуйн цуглуулга
            </span>
          </div>
          <div className="hidden items-center gap-4 text-[#FAF6EF]/80 md:flex">
            <Link href="/videos" className="inline-flex items-center gap-1.5 hover:text-[#E5B53B] transition-colors">
              <Film className="h-3.5 w-3.5" />
              <span>Видео Галерей</span>
            </Link>
            <a href="tel:77772121" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span>7777-2121</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#2B1C5A]/10 bg-[#FAF6EF]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Left: Mobile menu + search */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Цэс нээх"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#2B1C5A]/8 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Хайлт"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#2B1C5A]/8 transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Brand Emblem */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-[#2B1C5A] shadow-sm ring-1 ring-[#2B1C5A]/15 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
              <img
                src="/images/homemore-logo.png"
                alt="Home&more logo"
                className="h-full w-full object-cover scale-125"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-[0.04em] text-[#2B1C5A] sm:text-2xl">
                Home&amp;more
              </span>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E86F2D]">
                Life Made Easy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#2B1C5A] text-[#FAF6EF]"
                      : "text-[#19142B]/80 hover:bg-[#2B1C5A]/8 hover:text-[#2B1C5A]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Бараа хайх"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#2B1C5A]/8 transition-colors lg:flex"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>

            <Link
              href="/account"
              aria-label="Миний бүртгэл"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#2B1C5A]/8 transition-colors sm:flex"
            >
              <User className="h-[19px] w-[19px]" />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Хүслийн жагсаалт"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#2B1C5A]/8 transition-colors"
            >
              <Heart className="h-[19px] w-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D94F3D] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Сагс нээх"
              className="relative flex h-10 items-center gap-2 rounded-full bg-[#2B1C5A] px-3.5 text-sm font-medium text-[#FAF6EF] shadow-sm transition-all hover:bg-[#3A2775] sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Сагс</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E86F2D] px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#19142B]/65 p-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#2B1C5A]/15 bg-[#FAF6EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 border-b border-[#2B1C5A]/10 px-5 py-4">
              <Search className="h-5 w-5 text-[#E86F2D]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ваар, Bloomingville, Lodge ширэм, EKO хогийн сав, ORCA..."
                className="w-full bg-transparent text-base text-[#19142B] placeholder:text-[#5E5573]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#5E5573] hover:bg-[#2B1C5A]/10"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-5">
              {query.trim().length < 2 ? (
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#5E5573]">
                    Эрэлттэй цуглуулгууд
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {COLLECTION_META.map((c) => (
                      <Link
                        key={c.key}
                        href={`/shop?collection=${c.key}`}
                        onClick={() => setSearchOpen(false)}
                        className="rounded-full border border-[#2B1C5A]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#2B1C5A] hover:border-[#E86F2D] hover:text-[#E86F2D] transition-colors"
                      >
                        {c.titleMn}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#5E5573]">
                  «{query}» хайлтад тохирох бүтээгдэхүүн олдсонгүй.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {searchResults.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3.5 rounded-2xl bg-white p-2.5 hover:bg-[#F2EAE0] transition-colors"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-14 w-14 rounded-xl object-contain bg-[#FAF6EF] p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#19142B]">{p.name}</p>
                        <p className="text-xs text-[#5E5573]">
                          {p.brandName ? `${p.brandName} · ` : ""}
                          {p.categoryName}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-[#2B1C5A]">
                        {formatMnt(getEffectivePrice(p))}
                      </span>
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="mt-2 w-full rounded-full bg-[#2B1C5A] py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#3A2775]"
                  >
                    Бүх илэрцийг харах →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#19142B]/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-[84%] max-w-xs flex-col bg-[#FAF6EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#2B1C5A]/10 bg-[#2B1C5A] px-5 py-4 text-[#FAF6EF]">
              <div>
                <p className="font-display text-xl font-bold">Home&amp;more</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E5B53B]">Life Made Easy</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <div className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-[#19142B] hover:bg-[#2B1C5A]/8 hover:text-[#2B1C5A]"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-medium text-[#19142B] hover:bg-[#2B1C5A]/8 hover:text-[#2B1C5A]"
                >
                  Захиалга шалгах
                </Link>
              </div>

              <div className="mt-6 border-t border-[#2B1C5A]/10 pt-5">
                <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5573]">
                  Ангилал
                </p>
                <div className="space-y-1">
                  {COLLECTION_META.map((c) => (
                    <Link
                      key={c.key}
                      href={`/shop?collection=${c.key}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#19142B]/85 hover:bg-white"
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: c.accentHex }}
                      />
                      <span className="truncate">{c.titleMn}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#2B1C5A]/10 bg-[#F2EAE0] p-4 text-xs text-[#5E5573]">
              <p className="font-semibold text-[#2B1C5A]">Хүннү Шоппинг Молл · F1 давхар</p>
              <p className="mt-1">Утас: 7777-2121 · Өдөр бүр 10:00–21:00</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
