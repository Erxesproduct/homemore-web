"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold text-[#19142B]">
        Таны <span className="italic text-[#2B1C5A]">сагс</span>
      </h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-[2rem] border border-[#2B1C5A]/10 bg-white py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#2B1C5A]/40" />
          <p className="mt-4 font-display text-2xl font-bold text-[#2B1C5A]">
            Сагс хоосон байна
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E86F2D]"
          >
            <span>Дэлгүүр рүү буцах</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.selectedOption || ""}`}
                className="flex flex-col gap-4 rounded-3xl border border-[#2B1C5A]/10 bg-white p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#FAF6EF] p-2"
                >
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-semibold text-[#19142B] hover:text-[#E86F2D]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-[#5E5573]">
                    SKU: {item.sku} · {item.selectedOption || item.categoryName}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#2B1C5A]">
                    {formatMnt(item.unitPrice)}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div className="flex items-center gap-1.5 rounded-full border border-[#2B1C5A]/15 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#FAF6EF]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#2B1C5A] hover:bg-[#FAF6EF]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.selectedOption)}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[#D94F3D] hover:bg-[#D94F3D]/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-[#2B1C5A]/12 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#2B1C5A]">Захиалгын дүн</h2>
              <div className="mt-4 space-y-2.5 border-b border-[#2B1C5A]/10 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5E5573]">Барааны дүн</span>
                  <span className="font-semibold">{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5E5573]">Хүргэлт</span>
                  <span className="text-xs text-[#4E7C6B]">Тооцооны алхамд сонгоно</span>
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-sm font-semibold">Нийт</span>
                <span className="font-display text-3xl font-bold text-[#2B1C5A]">
                  {formatMnt(cartSubtotal)}
                </span>
              </div>
              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#E86F2D] py-3.5 text-sm font-semibold text-white hover:bg-[#D94F3D] transition-colors"
              >
                <span>Төлбөр төлөх алхам руу</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
