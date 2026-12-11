"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  Printer,
  QrCode,
  Receipt,
  ShieldAlert,
  Truck,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import { getOrderStatusMeta, ORDER_STATUS_FLOW } from "@/lib/order-config";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { getSavedOrder } = useStore();
  const shop = getShopMeta();

  const order = getSavedOrder(orderNumber);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-[2rem] border border-[#2B1C5A]/12 bg-white p-10">
          <Receipt className="mx-auto h-10 w-10 text-[#2B1C5A]/45" />
          <h1 className="mt-4 font-display text-3xl font-bold text-[#2B1C5A]">
            Захиалга: {orderNumber}
          </h1>
          <p className="mt-2 text-sm text-[#5E5573]">
            Энэхүү төхөөрөмжийн санах ойд захиалгын дэлгэрэнгүй хадгалагдаагүй байна. Та захиалгаа
            тодруулах бол <strong>{shop.phone}</strong> утсаар холбогдоно уу.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/orders"
              className="rounded-full bg-[#2B1C5A] px-6 py-2.5 text-xs font-semibold text-white"
            >
              Захиалгууд руу буцах
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-[#2B1C5A]/20 px-6 py-2.5 text-xs font-semibold text-[#2B1C5A]"
            >
              Дэлгүүр рүү буцах
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const statusMeta = getOrderStatusMeta(order.status);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] bg-[#2B1C5A] p-7 text-white sm:flex-row sm:items-center sm:p-10">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4E7C6B] px-3 py-1 text-[11px] font-semibold text-white">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{statusMeta.labelMn}</span>
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Баярлалаа! Захиалга бүртгэгдлээ
          </h1>
          <p className="mt-1 font-mono text-sm text-[#E5B53B]">{order.orderNumber}</p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#2B1C5A] hover:bg-[#E5B53B] transition-colors sm:self-auto"
        >
          <Printer className="h-4 w-4" />
          <span>Баримт хэвлэх</span>
        </button>
      </div>

      {/* Status Timeline */}
      <div className="mt-6 rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5E5573]">
          Захиалгын явц
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-6">
          {ORDER_STATUS_FLOW.filter((s) => s.stepIndex > 0).map((s) => {
            const done = s.stepIndex <= statusMeta.stepIndex;
            return (
              <div
                key={s.code}
                className={`rounded-2xl p-3 text-xs ${
                  done ? "bg-[#2B1C5A] text-white" : "bg-[#FAF6EF] text-[#5E5573]"
                }`}
              >
                <span className="font-bold">0{s.stepIndex}</span>
                <p className="mt-1 font-medium leading-snug">{s.labelMn}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* QPay & eBarimt Split */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Payment Block */}
        <div className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#2B1C5A]">
            <QrCode className="h-5 w-5 text-[#E86F2D]" />
            <span>
              {order.paymentMethod === "qpay" ? "QPay төлбөр" : "Дансны шилжүүлэг"}
            </span>
          </h2>

          {order.paymentMethod === "qpay" && order.qpayInvoice ? (
            <div className="mt-4">
              {order.qpayInvoice.mode === "architecture_preview" && (
                <div className="mb-4 flex items-start gap-2 rounded-2xl bg-[#E5B53B]/18 p-3 text-xs text-[#19142B]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#E86F2D]" />
                  <span>
                    <strong>QPay Architecture Preview:</strong> Бодит QR идэвхжүүлэхийн тулд erxes
                    админы <code>Settings → Payments → QPay</code> хэсэгт мерчант эрхээ холбоно.
                  </span>
                </div>
              )}

              {order.qpayInvoice.qrImageUrl ? (
                <img
                  src={order.qpayInvoice.qrImageUrl}
                  alt="QPay QR"
                  className="mx-auto h-48 w-48 rounded-2xl border p-2"
                />
              ) : (
                <div className="rounded-2xl border border-dashed border-[#2B1C5A]/25 bg-[#FAF6EF] p-4 text-center">
                  <QrCode className="mx-auto h-14 w-14 text-[#2B1C5A]/50" />
                  <p className="mt-2 font-mono text-[11px] break-all text-[#5E5573]">
                    {order.qpayInvoice.invoiceId}
                  </p>
                </div>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2">
                {order.qpayInvoice.deepLinks.slice(0, 6).map((bank) => (
                  <a
                    key={bank.name}
                    href={bank.link}
                    className="flex items-center justify-between rounded-xl border border-[#2B1C5A]/12 bg-[#FAF6EF] px-3 py-2 text-xs font-semibold text-[#2B1C5A] hover:border-[#E86F2D]"
                  >
                    <span>{bank.description}</span>
                    <ExternalLink className="h-3 w-3 text-[#E86F2D]" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl bg-[#FAF6EF] p-4 text-sm">
              <p className="font-bold text-[#2B1C5A]">{shop.bankTransfer.bankName}</p>
              <p className="mt-1 font-mono text-xl font-bold text-[#19142B]">
                {shop.bankTransfer.accountNumber}
              </p>
              <p className="mt-1 text-xs text-[#5E5573]">
                Хүлээн авагч: <strong>{shop.bankTransfer.accountName}</strong>
              </p>
              <p className="mt-2 text-xs text-[#5E5573]">
                Гүйлгээний утга:{" "}
                <strong className="font-mono text-[#E86F2D]">{order.orderNumber}</strong>
              </p>
            </div>
          )}
        </div>

        {/* eBarimt Block */}
        <div className="rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#2B1C5A]">
            <Receipt className="h-5 w-5 text-[#4E7C6B]" />
            <span>eBarimt НӨАТ баримт</span>
          </h2>

          {order.ebarimt.mode === "architecture_preview" && (
            <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[#4E7C6B]/12 p-3 text-xs text-[#19142B]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#4E7C6B]" />
              <span>
                <strong>PosAPI 3.0 Preview:</strong> Бодит ДДТД / сугалаа олгохын тулд erxes админы{" "}
                <code>Settings → Integrations → eBarimt (PosAPI)</code> тохиргоог хийнэ.
              </span>
            </div>
          )}

          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#5E5573]">Төрөл</dt>
              <dd className="font-semibold text-[#19142B]">
                {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
              </dd>
            </div>
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <dt className="text-[#5E5573]">Байгууллагын РД</dt>
                <dd className="font-mono font-bold text-[#2B1C5A]">
                  {order.ebarimt.companyRegister}
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#5E5573]">ДДТД</dt>
              <dd className="font-mono text-xs font-semibold text-[#2B1C5A]">
                {order.ebarimt.ddtd}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5E5573]">НӨАТ (10%)</dt>
              <dd className="font-semibold">{formatMnt(order.ebarimt.vatAmountMnt)}</dd>
            </div>
            <div className="flex justify-between border-t border-[#2B1C5A]/10 pt-2.5">
              <dt className="font-bold text-[#19142B]">Баримтын нийт дүн</dt>
              <dd className="font-bold text-[#2B1C5A]">{formatMnt(order.ebarimt.totalAmountMnt)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Items & Delivery Summary */}
      <div className="mt-6 rounded-3xl border border-[#2B1C5A]/12 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2B1C5A]/10 pb-4">
          <h2 className="font-display text-2xl font-bold text-[#2B1C5A]">Захиалгын задаргаа</h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E7C6B]">
            <Truck className="h-4 w-4" />
            {order.deliveryZoneLabel}
          </span>
        </div>

        <ul className="mt-4 divide-y divide-[#2B1C5A]/8">
          {order.items.map((item) => (
            <li
              key={`${item.productId}-${item.selectedOption || ""}`}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 shrink-0 rounded-xl bg-[#FAF6EF] p-1 object-contain"
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#19142B]">{item.name}</p>
                  <p className="text-xs text-[#5E5573]">
                    SKU: {item.sku} · {item.quantity} × {formatMnt(item.unitPrice)}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-bold text-[#2B1C5A]">
                {formatMnt(item.unitPrice * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-4 border-t border-[#2B1C5A]/10 pt-4 text-sm sm:grid-cols-2">
          <div className="text-xs text-[#5E5573]">
            <p className="font-bold text-[#2B1C5A]">Хүлээн авагч</p>
            <p className="mt-1">
              {order.customer.fullName} · {order.customer.phone}
            </p>
            <p>
              {order.customer.city}, {order.customer.district}, {order.customer.addressLine}
            </p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-xs text-[#5E5573]">
              Барааны дүн: <strong>{formatMnt(order.subtotalMnt)}</strong>
            </p>
            <p className="text-xs text-[#5E5573]">
              Хүргэлт:{" "}
              <strong>
                {order.freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(order.deliveryFeeMnt)}
              </strong>
            </p>
            <p className="font-display text-2xl font-bold text-[#2B1C5A]">
              Нийт: {formatMnt(order.totalMnt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
