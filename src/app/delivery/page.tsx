import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CreditCard, FileCheck2, MapPin, Truck } from "lucide-react";
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD_MNT, ORDER_STATUS_FLOW } from "@/lib/order-config";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Хүргэлт, Төлбөр & НӨАТ",
  description:
    "Home&more Mongolia хүргэлтийн бүс, тариф (11,000₮), Хүннү Молл F1 үнэгүй авах, QPay төлбөр болон eBarimt НӨАТ-ийн баримт.",
};

export default function DeliveryPage() {
  const shop = getShopMeta();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="rounded-[2rem] bg-[#2B1C5A] p-8 text-[#FAF6EF] sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5B53B]">
          Delivery, QPay &amp; eBarimt Policy
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
          Хүргэлтийн бүс, <span className="italic text-[#E5B53B]">төлбөр ба НӨАТ</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF6EF]/80 sm:text-base">
          {shop.paymentPolicy} {shop.deliveryPolicy}
        </p>
      </div>

      {/* Delivery Zones */}
      <section className="mt-10">
        <h2 className="font-display text-3xl font-bold text-[#19142B]">Хүргэлтийн сонголтууд</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {DELIVERY_ZONES.map((zone) => (
            <div
              key={zone.code}
              className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {zone.baseFeeMnt === 0 ? (
                    <MapPin className="h-5 w-5 text-[#4E7C6B]" />
                  ) : (
                    <Truck className="h-5 w-5 text-[#E86F2D]" />
                  )}
                  <h3 className="font-bold text-[#2B1C5A]">{zone.nameMn}</h3>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                    zone.baseFeeMnt === 0
                      ? "bg-[#4E7C6B]/15 text-[#4E7C6B]"
                      : "bg-[#2B1C5A]/8 text-[#2B1C5A]"
                  }`}
                >
                  {zone.baseFeeMnt === 0 ? "ҮНЭГҮЙ (0₮)" : formatMnt(zone.baseFeeMnt)}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-[#E86F2D]">{zone.estimatedTimeMn}</p>
              <p className="mt-2 text-sm text-[#5E5573]">{zone.coverageMn}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {zone.districts.map((d) => (
                  <span
                    key={d}
                    className="rounded-full bg-[#FAF6EF] px-2.5 py-1 text-[11px] text-[#5E5573]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-[#5E5573]">
          * Улаанбаатар үндсэн хүргэлт {formatMnt(FREE_DELIVERY_THRESHOLD_MNT)}-с дээш захиалгад{" "}
          <strong>ҮНЭГҮЙ</strong>. Хүннү Шоппинг Молл F1 давхраас өдөр бүр 10:00–21:00 цагийн
          хооронд үнэгүй авах боломжтой.
        </p>
      </section>

      {/* Payment & eBarimt */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
          <CreditCard className="h-6 w-6 text-[#E86F2D]" />
          <h3 className="mt-3 font-display text-2xl font-bold text-[#2B1C5A]">
            QPay &amp; Дансны шилжүүлэг
          </h3>
          <p className="mt-2 text-sm text-[#5E5573]">{shop.paymentPolicy}</p>
          <div className="mt-4 rounded-2xl bg-[#FAF6EF] p-4 text-xs">
            <p className="font-bold text-[#2B1C5A]">{shop.bankTransfer.bankName}</p>
            <p className="mt-1 font-mono text-base font-bold text-[#19142B]">
              {shop.bankTransfer.accountNumber}
            </p>
            <p className="mt-0.5 text-[#5E5573]">Хүлээн авагч: {shop.bankTransfer.accountName}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
          <FileCheck2 className="h-6 w-6 text-[#4E7C6B]" />
          <h3 className="mt-3 font-display text-2xl font-bold text-[#2B1C5A]">
            eBarimt НӨАТ-ийн баримт (B2C &amp; B2B)
          </h3>
          <p className="mt-2 text-sm text-[#5E5573]">
            Захиалга бүр НӨАТ-ийн баримттай олгогдоно. Хувь хүн болон байгууллагын (7 оронтой
            регистрийн дугаар) сонголтыг захиалгын хуудаснаас шууд сонгоно.
          </p>
          <p className="mt-3 text-xs text-[#5E5573]">
            <strong>Анхаарах:</strong> {shop.termsOfService}
          </p>
        </div>
      </section>

      {/* 7-Stage Order Lifecycle */}
      <section className="mt-12 rounded-[2rem] border border-[#2B1C5A]/12 bg-white p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold text-[#19142B]">Захиалгын төлөвүүд</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORDER_STATUS_FLOW.filter((s) => s.stepIndex > 0).map((s) => (
            <div key={s.code} className="rounded-2xl bg-[#FAF6EF] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#2B1C5A] text-xs font-bold text-[#E5B53B]">
                {s.stepIndex}
              </span>
              <h3 className="mt-2.5 text-sm font-bold text-[#2B1C5A]">{s.labelMn}</h3>
              <p className="mt-1 text-xs text-[#5E5573]">{s.descriptionMn}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E86F2D]"
          >
            <span>Худалдан авалт хийх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 rounded-full border border-[#2B1C5A]/20 px-5 py-3 text-xs font-semibold text-[#2B1C5A]"
          >
            <span>Захиалга шалгах</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
