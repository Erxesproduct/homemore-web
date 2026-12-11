import React from "react";
import Link from "next/link";
import { Facebook, Film, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { COLLECTION_META, getShopMeta } from "@/lib/catalog";

export function Footer() {
  const shop = getShopMeta();

  return (
    <footer className="relative overflow-hidden bg-[#1B113B] text-[#FAF6EF]">
      {/* Subtle Majolica Ceramic Color Band */}
      <div className="grid h-1.5 w-full grid-cols-5">
        <div className="bg-[#E86F2D]" />
        <div className="bg-[#D94F3D]" />
        <div className="bg-[#E5B53B]" />
        <div className="bg-[#4E7C6B]" />
        <div className="bg-[#E7B8C1]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-2xl bg-[#2B1C5A] ring-1 ring-white/15">
                <img
                  src="/images/homemore-logo.png"
                  alt="Home&more"
                  className="h-full w-full object-cover scale-125"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold tracking-wide text-white">Home&amp;more</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E5B53B]">
                  Life Made Easy
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF6EF]/75">
              «Амьдрал илүү хялбар боллоо.» — Нидерландын Kersten B.V. майолика урлагийн ваар,
              Данийн Bloomingville шаазан, 129 жилийн түүхт Lodge ширмэн сав, EKO ухаалаг гэр ахуйн
              албан ёсны галерей дэлгүүр.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:border-[#E86F2D] hover:bg-[#E86F2D] transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:border-[#E5B53B] hover:bg-[#E5B53B] hover:text-[#1B113B] transition-colors"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook</span>
              </a>
              <a
                href={shop.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:border-[#D94F3D] hover:bg-[#D94F3D] transition-colors"
              >
                <Youtube className="h-4 w-4" />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
              Цуглуулгууд
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF6EF]/80">
              {COLLECTION_META.map((c) => (
                <li key={c.key}>
                  <Link
                    href={`/shop?collection=${c.key}`}
                    className="hover:text-white transition-colors"
                  >
                    {c.titleMn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore & Support */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
              Үйлчилгээ
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF6EF]/80">
              <li>
                <Link href="/brands" className="hover:text-white transition-colors">
                  Олон улсын брэндүүд
                </Link>
              </li>
              <li>
                <Link href="/videos" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                  <Film className="h-3.5 w-3.5 text-[#E86F2D]" />
                  <span>Албан ёсны бичлэгүүд</span>
                </Link>
              </li>
              <li>
                <Link href="/showroom" className="hover:text-white transition-colors">
                  Хүннү Молл шоурум
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-white transition-colors">
                  Хүргэлт &amp; QPay / НӨАТ
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white transition-colors">
                  Захиалга хянах
                </Link>
              </li>
            </ul>
          </div>

          {/* Flagship Showroom Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
              Хүннү Молл Шоурум
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF6EF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E86F2D]" />
                <span>{shop.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E5B53B]" />
                <a href={`tel:${shop.phone}`} className="hover:text-white transition-colors">
                  {shop.phone} (Өдөр бүр 10:00 – 21:00)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#4E7C6B]" />
                <a href={`mailto:${shop.email}`} className="hover:text-white transition-colors">
                  {shop.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs text-[#FAF6EF]/75">
              <p className="font-semibold text-white">QPay &amp; eBarimt НӨАТ</p>
              <p className="mt-1">
                {shop.bankTransfer.bankName}: <span className="font-mono text-white">{shop.bankTransfer.accountNumber}</span> ({shop.bankTransfer.accountName})
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF6EF]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Home&amp;more Mongolia (ХҮННҮ МОЛЛ ХХК). Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>homemore.mn · erxes 3.0 e-Commerce Ready</p>
        </div>
      </div>
    </footer>
  );
}
