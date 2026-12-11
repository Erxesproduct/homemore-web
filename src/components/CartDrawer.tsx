"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

const FREE_DELIVERY_THRESHOLD = 500000;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#19142B]/55 backdrop-blur-sm"
          onClick={() => setCartDrawerOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="flex h-full w-full max-w-md flex-col bg-[#FAF6EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2B1C5A]/10 bg-[#2B1C5A] px-5 py-4 text-[#FAF6EF]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#E5B53B]" />
                <h2 className="font-display text-xl font-bold">Таны сагс ({cartCount})</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Сагс хаах"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Delivery info strip */}
            <div className="border-b border-[#2B1C5A]/10 bg-[#F2EAE0] px-5 py-3">
              <div className="flex items-center gap-2 text-xs text-[#2B1C5A]">
                <Truck className="h-4 w-4 shrink-0 text-[#E86F2D]" />
                {remainingForFree === 0 && cartSubtotal > 0 ? (
                  <span className="font-semibold text-[#4E7C6B]">
                    Баяр хүргэе! Улаанбаатар хот дотор ҮНЭГҮЙ хүргэлт идэвхжлээ.
                  </span>
                ) : (
                  <span>
                    Үндсэн хүргэлт 11,000₮ · Хүннү Молл F1-ээс <strong>үнэгүй</strong> авах боломжтой
                  </span>
                )}
              </div>
              {cartSubtotal > 0 && (
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#2B1C5A]/12">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E86F2D] to-[#4E7C6B] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2B1C5A]/8 text-[#2B1C5A]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-2xl font-bold text-[#2B1C5A]">
                    Сагс хоосон байна
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#5E5573]">
                    Нидерланд майолика ваар, Bloomingville шаазан болон гэр ахуйн онцгой цуглуулгаа сонгоорой.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartDrawerOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3A2775]"
                  >
                    <span>Бүх бараа үзэх</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {cart.map((item) => (
                    <li
                      key={`${item.productId}-${item.selectedOption || ""}`}
                      className="flex gap-3.5 rounded-2xl border border-[#2B1C5A]/10 bg-white p-3"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setCartDrawerOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#FAF6EF] p-1.5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setCartDrawerOpen(false)}
                            className="line-clamp-2 text-sm font-semibold text-[#19142B] hover:text-[#E86F2D]"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-[11px] text-[#5E5573]">
                            {item.brandName ? `${item.brandName} · ` : ""}
                            {item.selectedOption || item.categoryName}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#2B1C5A]">
                            {formatMnt(item.unitPrice * item.quantity)}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label="Тоо хасах"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#2B1C5A]/15 text-[#2B1C5A] hover:bg-[#FAF6EF]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                            <button
                              type="button"
                              aria-label="Тоо нэмэх"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#2B1C5A]/15 text-[#2B1C5A] hover:bg-[#FAF6EF]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Устгах"
                              onClick={() => removeFromCart(item.productId, item.selectedOption)}
                              className="ml-1 flex h-7 w-7 items-center justify-center rounded-full text-[#D94F3D] hover:bg-[#D94F3D]/10"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#2B1C5A]/10 bg-white p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5E5573]">Барааны нийт дүн</span>
                  <span className="font-display text-2xl font-bold text-[#2B1C5A]">
                    {formatMnt(cartSubtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#5E5573]">
                  НӨАТ-ийн баримт (eBarimt) болон QPay төлбөр захиалгын алхамд бодогдоно.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={() => setCartDrawerOpen(false)}
                    className="flex items-center justify-center rounded-full border border-[#2B1C5A]/20 py-3 text-xs font-semibold text-[#2B1C5A] hover:bg-[#FAF6EF]"
                  >
                    Сагс харах
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setCartDrawerOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#E86F2D] py-3 text-xs font-semibold text-white shadow-sm hover:bg-[#D94F3D] transition-colors"
                  >
                    <span>Захиалах</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
