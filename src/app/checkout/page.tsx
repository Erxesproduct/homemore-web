"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CreditCard,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import {
  calculateDeliveryFee,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  getDeliveryZone,
} from "@/lib/order-config";
import type { DeliveryZoneCode, EbarimtType, OrderRecord, PaymentMethodCode } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const shop = getShopMeta();
  const { cart, cartSubtotal, clearCart, saveOrder } = useStore();

  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState(DELIVERY_ZONES[0].districts[0]);
  const [addressLine, setAddressLine] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedZoneConfig = getDeliveryZone(deliveryZone);
  const { feeMnt: deliveryFeeMnt, freeDeliveryApplied } = calculateDeliveryFee(
    deliveryZone,
    cartSubtotal
  );
  const totalMnt = cartSubtotal + deliveryFeeMnt;

  function handleZoneChange(code: DeliveryZoneCode) {
    setDeliveryZone(code);
    const cfg = getDeliveryZone(code);
    setDistrict(cfg.districts[0] || "");
    if (code === "pickup_hunnu_mall" && !addressLine.trim()) {
      setAddressLine("Хүннү Шоппинг Молл F1 давхар (өөрөө авах)");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }
    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setError("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            selectedOption: i.selectedOption,
          })),
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            city: deliveryZone === "countryside_cargo" ? district : "Улаанбаатар",
            district,
            addressLine: addressLine.trim(),
            notes: notes.trim() || undefined,
          },
        }),
      });

      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (!res.ok || !data.order) {
        throw new Error(data.error || "Захиалга илгээхэд алдаа гарлаа.");
      }

      saveOrder(data.order);
      clearCart();
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа.");
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-[2rem] border border-[#2B1C5A]/12 bg-white p-12">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#2B1C5A]/40" />
          <h1 className="mt-4 font-display text-3xl font-bold text-[#2B1C5A]">
            Сагс хоосон байна
          </h1>
          <p className="mt-2 text-sm text-[#5E5573]">
            Захиалга өгөхийн тулд эхлээд бүтээгдэхүүнээ сонгон сагсанд нэмнэ үү.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E86F2D]"
          >
            <span>Бараа сонгох</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E86F2D]">
          Secure Checkout · QPay &amp; eBarimt
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold text-[#19142B]">
          Захиалга <span className="italic text-[#2B1C5A]">баталгаажуулах</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
        {/* Left Form Steps */}
        <div className="space-y-6 lg:col-span-7">
          {error && (
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#D94F3D]/30 bg-[#D94F3D]/10 px-4 py-3 text-sm text-[#D94F3D]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. Delivery Zone */}
          <section className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#2B1C5A]">
              <Truck className="h-5 w-5 text-[#E86F2D]" />
              <span>1. Хүргэлтийн сонголт</span>
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {DELIVERY_ZONES.map((zone) => {
                const active = deliveryZone === zone.code;
                const isFreeByThreshold =
                  zone.code === "ub_standard" && cartSubtotal >= FREE_DELIVERY_THRESHOLD_MNT;
                return (
                  <button
                    key={zone.code}
                    type="button"
                    onClick={() => handleZoneChange(zone.code)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-[#2B1C5A] bg-[#2B1C5A]/5 ring-2 ring-[#2B1C5A]/15"
                        : "border-[#2B1C5A]/12 bg-[#FAF6EF]/50 hover:border-[#2B1C5A]/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-[#19142B]">{zone.nameMn}</span>
                      <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#2B1C5A]">
                        {zone.baseFeeMnt === 0 || isFreeByThreshold
                          ? "ҮНЭГҮЙ"
                          : formatMnt(zone.baseFeeMnt)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5E5573]">{zone.estimatedTimeMn}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Customer & Address */}
          <section className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#2B1C5A]">
              <MapPin className="h-5 w-5 text-[#4E7C6B]" />
              <span>2. Хүлээн авагчийн мэдээлэл</span>
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#5E5573]">Овог, нэр *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ж: Б.Тэмүүлэн"
                  className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 text-sm focus:border-[#2B1C5A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#5E5573]">Утасны дугаар *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9911XXXX"
                  className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 text-sm focus:border-[#2B1C5A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#5E5573]">Имэйл (заавал биш)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 text-sm focus:border-[#2B1C5A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#5E5573]">Дүүрэг / Бүс</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 text-sm focus:border-[#2B1C5A] focus:outline-none"
                >
                  {selectedZoneConfig.districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#5E5573]">Дэлгэрэнгүй хаяг *</label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Хороо, хотхон, байр, орц, давхар, тоот..."
                  className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 text-sm focus:border-[#2B1C5A] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#5E5573]">Нэмэлт тэмдэглэл</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Хүргэлтийн цаг эсвэл бэлгийн савалгааны хүсэлт..."
                  className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 text-sm focus:border-[#2B1C5A] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#2B1C5A]">
              <CreditCard className="h-5 w-5 text-[#E86F2D]" />
              <span>3. Төлбөрийн хэлбэр</span>
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("qpay")}
                className={`rounded-2xl border p-4 text-left ${
                  paymentMethod === "qpay"
                    ? "border-[#2B1C5A] bg-[#2B1C5A]/5 ring-2 ring-[#2B1C5A]/15"
                    : "border-[#2B1C5A]/12 bg-[#FAF6EF]/50"
                }`}
              >
                <p className="text-sm font-bold text-[#2B1C5A]">QPay (Бүх банкны апп)</p>
                <p className="mt-1 text-xs text-[#5E5573]">
                  Хаан, Голомт, ХХБ, Төрийн банк, Хас, SocialPay, М Банк QR
                </p>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("bank_transfer")}
                className={`rounded-2xl border p-4 text-left ${
                  paymentMethod === "bank_transfer"
                    ? "border-[#2B1C5A] bg-[#2B1C5A]/5 ring-2 ring-[#2B1C5A]/15"
                    : "border-[#2B1C5A]/12 bg-[#FAF6EF]/50"
                }`}
              >
                <p className="text-sm font-bold text-[#2B1C5A]">Дансны шилжүүлэг</p>
                <p className="mt-1 text-xs text-[#5E5573]">
                  {shop.bankTransfer.bankName}: {shop.bankTransfer.accountNumber} ({shop.bankTransfer.accountName})
                </p>
              </button>
            </div>
          </section>

          {/* 4. eBarimt */}
          <section className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#2B1C5A]">
              <ShieldCheck className="h-5 w-5 text-[#4E7C6B]" />
              <span>4. НӨАТ-ийн баримт (eBarimt)</span>
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEbarimtType("individual")}
                className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-semibold ${
                  ebarimtType === "individual"
                    ? "border-[#2B1C5A] bg-[#2B1C5A] text-white"
                    : "border-[#2B1C5A]/15 bg-[#FAF6EF] text-[#2B1C5A]"
                }`}
              >
                <User className="h-4 w-4" />
                <span>Хувь хүн (B2C)</span>
              </button>
              <button
                type="button"
                onClick={() => setEbarimtType("organization")}
                className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-semibold ${
                  ebarimtType === "organization"
                    ? "border-[#2B1C5A] bg-[#2B1C5A] text-white"
                    : "border-[#2B1C5A]/15 bg-[#FAF6EF] text-[#2B1C5A]"
                }`}
              >
                <Building2 className="h-4 w-4" />
                <span>Байгууллага (B2B)</span>
              </button>
            </div>

            {ebarimtType === "organization" && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#5E5573]">
                    Байгууллагын РД (7 оронтой) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={7}
                    value={companyRegister}
                    onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                    placeholder="5123456"
                    className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 font-mono text-sm focus:border-[#2B1C5A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#5E5573]">Байгууллагын нэр</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ж: Хүннү Молл ХХК"
                    className="mt-1.5 w-full rounded-2xl border border-[#2B1C5A]/15 bg-[#FAF6EF] px-4 py-3 text-sm focus:border-[#2B1C5A] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Summary Sticky Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-[#2B1C5A]/12 bg-white p-6 shadow-md">
            <h2 className="font-display text-2xl font-bold text-[#2B1C5A]">
              Таны захиалга ({cart.length})
            </h2>

            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto border-b border-[#2B1C5A]/10 pb-4">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedOption || ""}`}
                  className="flex items-center gap-3 text-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-xl bg-[#FAF6EF] p-1 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-[#19142B]">{item.name}</p>
                    <p className="text-xs text-[#5E5573]">
                      {item.quantity} × {formatMnt(item.unitPrice)}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-[#2B1C5A]">
                    {formatMnt(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-b border-[#2B1C5A]/10 pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#5E5573]">Барааны дүн</span>
                <span className="font-semibold">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5E5573]">Хүргэлт ({selectedZoneConfig.nameMn.split(" (")[0]})</span>
                <span className={`font-semibold ${freeDeliveryApplied ? "text-[#4E7C6B]" : ""}`}>
                  {freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(deliveryFeeMnt)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#5E5573]">
                <span>НӨАТ (10% багтсан)</span>
                <span>{formatMnt(Math.round(totalMnt / 11))}</span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-sm font-bold text-[#19142B]">Нийт төлөх</span>
              <span className="font-display text-3xl font-bold text-[#2B1C5A]">
                {formatMnt(totalMnt)}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#E86F2D] py-4 text-sm font-bold text-white shadow-lg shadow-[#E86F2D]/25 hover:bg-[#D94F3D] disabled:opacity-60 transition-colors"
            >
              <span>{submitting ? "Захиалга үүсгэж байна..." : "Захиалга баталгаажуулах"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 text-center text-[11px] text-[#5E5573]">
              Лавлах утас: {shop.phone} · Хүннү Шоппинг Молл F1 давхар
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
