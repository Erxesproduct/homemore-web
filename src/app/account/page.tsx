"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart, Package, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

export default function AccountPage() {
  const { orders, wishlist, cartCount } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-[#2B1C5A] p-7 text-white sm:p-10">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <User className="h-7 w-7 text-[#E5B53B]" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E5B53B]">
              Home&amp;more Хэрэглэгчийн булан
            </p>
            <h1 className="font-display text-3xl font-bold">Миний бүртгэл &amp; Захиалгууд</h1>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Link
            href="/orders"
            className="rounded-2xl bg-white/10 p-4 hover:bg-white/15 transition-colors"
          >
            <Package className="h-5 w-5 text-[#E5B53B]" />
            <p className="mt-2 text-2xl font-bold">{orders.length}</p>
            <p className="text-xs text-white/75">Захиалга</p>
          </Link>
          <Link
            href="/wishlist"
            className="rounded-2xl bg-white/10 p-4 hover:bg-white/15 transition-colors"
          >
            <Heart className="h-5 w-5 text-[#E7B8C1]" />
            <p className="mt-2 text-2xl font-bold">{wishlist.length}</p>
            <p className="text-xs text-white/75">Хүслийн жагсаалт</p>
          </Link>
          <Link
            href="/cart"
            className="rounded-2xl bg-white/10 p-4 hover:bg-white/15 transition-colors"
          >
            <ShoppingBag className="h-5 w-5 text-[#E86F2D]" />
            <p className="mt-2 text-2xl font-bold">{cartCount}</p>
            <p className="text-xs text-white/75">Сагсанд</p>
          </Link>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-[#2B1C5A]/10 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#2B1C5A]">Сүүлийн захиалгууд</h2>
          <Link href="/orders" className="text-xs font-semibold text-[#E86F2D] hover:underline">
            Бүгдийг харах →
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#5E5573]">
            <p>Одоогоор бүртгэгдсэн захиалга алга байна.</p>
            <Link
              href="/shop"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#2B1C5A] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <span>Дэлгүүрээр зочлох</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {orders.slice(0, 5).map((o) => (
              <Link
                key={o.orderNumber}
                href={`/orders/${encodeURIComponent(o.orderNumber)}`}
                className="flex items-center justify-between rounded-2xl border border-[#2B1C5A]/10 bg-[#FAF6EF] p-4 hover:border-[#2B1C5A]"
              >
                <div>
                  <p className="font-mono text-sm font-bold text-[#2B1C5A]">{o.orderNumber}</p>
                  <p className="text-xs text-[#5E5573]">
                    {o.deliveryZoneLabel} · {o.items.length} төрлийн бараа
                  </p>
                </div>
                <span className="font-bold text-[#19142B]">{formatMnt(o.totalMnt)}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
