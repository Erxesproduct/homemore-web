"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Facebook, Film, Instagram, Play, Youtube } from "lucide-react";
import type { OfficialVideo } from "@/lib/types";
import { getCollectionMeta, getShopMeta } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function VideoCinemaSection({ videos }: { videos: OfficialVideo[] }) {
  const { setActiveVideo } = useStore();
  const shop = getShopMeta();
  const [selectedId, setSelectedId] = useState(videos[0]?.id || "");
  const [inlinePlaying, setInlinePlaying] = useState(false);

  const featured = videos.find((v) => v.id === selectedId) ?? videos[0];
  if (!featured) return null;

  const sideVideos = videos.slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-[#1B113B] py-16 text-[#FAF6EF] sm:py-24">
      {/* Warm ceramic spotlight ambience */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#E86F2D]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#4E7C6B]/25 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
              <Film className="h-3.5 w-3.5" />
              <span>Home&amp;more Video Cinema</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
              Амьдралыг хялбарчлах <span className="italic text-[#E5B53B]">бодит бичлэгүүд</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#FAF6EF]/75 sm:text-base">
              Home&amp;more Mongolia албан ёсны сувгийн бүтээгдэхүүний хэрэглээ, гэрийн эмх цэгц,
              гал тогоо ба амьдралын хэв маягийн бодит бичлэгүүдийг шууд эндээс үзээрэй.
            </p>
          </div>

          <Link
            href="/videos"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#E5B53B] hover:bg-[#E5B53B] hover:text-[#1B113B] transition-colors"
          >
            <span>Бүх {videos.length} бичлэг үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Main Cinema Stage + Side Playlist */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Featured Inline Player */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-[#120B29] shadow-2xl">
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                {inlinePlaying ? (
                  <iframe
                    key={featured.id}
                    src={`${featured.embedUrl}&autoplay=1`}
                    title={featured.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setInlinePlaying(true)}
                    className="group relative block h-full w-full text-left"
                  >
                    <img
                      src={featured.thumbnail}
                      alt={featured.title}
                      className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120B29]/90 via-[#120B29]/25 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E86F2D] text-white shadow-2xl shadow-[#E86F2D]/40 transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-8 w-8 fill-current ml-1" />
                      </span>
                    </div>
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                      <div>
                        <span className="rounded-full bg-[#E5B53B] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1B113B]">
                          Тоглуулах
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                          {featured.title}
                        </h3>
                      </div>
                    </div>
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="line-clamp-2 text-sm text-[#FAF6EF]/80">{featured.description}</p>
                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/shop?collection=${featured.collectionKey}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E86F2D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D94F3D] transition-colors"
                  >
                    <span>
                      {getCollectionMeta(featured.collectionKey).titleMn.split(" ")[0]} үзэх
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(featured)}
                    className="rounded-full border border-white/20 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
                  >
                    Томоор үзэх
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Playlist + Social Reels Strip */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-2.5">
              {sideVideos.map((v) => {
                const active = v.id === featured.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(v.id);
                      setInlinePlaying(true);
                    }}
                    className={`group flex w-full items-center gap-3.5 rounded-2xl border p-2.5 text-left transition-all ${
                      active
                        ? "border-[#E5B53B] bg-white/12"
                        : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                    }`}
                  >
                    <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-black">
                      <img
                        src={v.thumbnail}
                        alt={v.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full ${
                            active ? "bg-[#E5B53B] text-[#1B113B]" : "bg-white/90 text-[#1B113B]"
                          }`}
                        >
                          <Play className="h-3 w-3 fill-current ml-0.5" />
                        </span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-semibold text-white">{v.title}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#FAF6EF]/65">
                        {v.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Social Reels Banner */}
            <div className="rounded-2xl border border-white/15 bg-gradient-to-r from-[#2B1C5A] to-[#3B2678] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5B53B]">
                Шинэ Reels &amp; Видео сувгууд
              </p>
              <p className="mt-1 text-xs text-[#FAF6EF]/80">
                Өдөр бүрийн шинэ ваар, гэрийн декор задаргаа болон Хүннү Молл шоурумын богино бичлэгүүд:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={shop.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2B1C5A] hover:bg-[#E5B53B] transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#E86F2D]" />
                  <span>@homemoremongolia Reels</span>
                </a>
                <a
                  href={shop.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  <span>Facebook Видео</span>
                </a>
                <a
                  href={shop.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <Youtube className="h-3.5 w-3.5 text-[#D94F3D]" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
