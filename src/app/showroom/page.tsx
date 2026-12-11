import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock, Facebook, Instagram, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { getShopMeta } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Хүннү Молл Шоурум",
  description:
    "Home&more Mongolia албан ёсны дэлгүүр: ХУД-24 хороо, Яармаг Наадамчдын гудамж, Хүннү Шоппинг Молл F1 давхар. Утас: 77772121.",
};

export default function ShowroomPage() {
  const shop = getShopMeta();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid overflow-hidden rounded-[2rem] border border-[#2B1C5A]/12 bg-white shadow-xl lg:grid-cols-12">
        <div className="relative min-h-[300px] lg:col-span-6">
          <img
            src="/images/showroom-hunnu.jpg"
            alt="Home&more Хүннү Шоппинг Молл F1 давхар"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#2B1C5A] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Flagship Showroom</span>
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-[#19142B] sm:text-5xl">
            Хүннү Шоппинг Молл · <span className="italic text-[#2B1C5A]">F1 давхар</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5573]">
            Та бүхэн манай Хүннү Шоппинг Молл дахь албан ёсны галерей дэлгүүрт хүрэлцэн ирж
            Kersten B.V. майолика урлагийн ваар, Bloomingville шаазан, Lodge ширмэн сав, EKO ухаалаг
            хогийн сав, ORCA хөргүүрүүдийг өөрийн нүдээр харж, зөвлөгөө аван сонгоорой.
          </p>

          <div className="mt-6 space-y-3 rounded-3xl bg-[#FAF6EF] p-5 text-sm">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E86F2D]" />
              <span>
                <strong className="text-[#2B1C5A]">Хаяг:</strong> {shop.address}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-[#4E7C6B]" />
              <span>
                <strong className="text-[#2B1C5A]">Цагийн хуваарь:</strong> Өдөр бүр 10:00 – 21:00
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-[#2B1C5A]" />
              <span>
                <strong className="text-[#2B1C5A]">Лавлах утас:</strong>{" "}
                <a href={`tel:${shop.phone}`} className="underline hover:text-[#E86F2D]">
                  {shop.phone}
                </a>
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#2B1C5A]" />
              <span>
                <strong className="text-[#2B1C5A]">Имэйл:</strong> {shop.email}
              </span>
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E86F2D] transition-colors"
            >
              <span>Онлайн захиалах (0₮ дэлгүүрээс авах)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={shop.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#2B1C5A]/20 px-4 py-3 text-xs font-semibold text-[#2B1C5A] hover:border-[#E86F2D]"
            >
              <Instagram className="h-4 w-4 text-[#E86F2D]" />
              <span>Instagram</span>
            </a>
            <a
              href={shop.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#2B1C5A]/20 px-4 py-3 text-xs font-semibold text-[#2B1C5A] hover:border-[#2B1C5A]"
            >
              <Facebook className="h-4 w-4" />
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
