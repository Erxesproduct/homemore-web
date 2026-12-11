"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Facebook, Film, Instagram, Play, Youtube } from "lucide-react";
import type { CollectionKey, OfficialVideo, ShopMeta } from "@/lib/types";
import { COLLECTION_META, getCollectionMeta } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface VideosPageClientProps {
  videos: OfficialVideo[];
  shop: ShopMeta;
}

export function VideosPageClient({ videos, shop }: VideosPageClientProps) {
  const { setActiveVideo } = useStore();
  const [filter, setFilter] = useState<CollectionKey | "all">("all");
  const [featuredId, setFeaturedId] = useState(videos[0]?.id || "");
  const [playingInline, setPlayingInline] = useState(false);

  const featured = videos.find((v) => v.id === featuredId) ?? videos[0];
  const visibleVideos =
    filter === "all" ? videos : videos.filter((v) => v.collectionKey === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Cinema Hero Banner */}
      <div className="overflow-hidden rounded-[2rem] bg-[#1B113B] p-6 text-[#FAF6EF] shadow-2xl sm:p-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
              <Film className="h-3.5 w-3.5" />
              <span>Official Home&amp;more Video Archive · {videos.length} бичлэг</span>
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
              Home&amp;more <span className="italic text-[#E5B53B]">Видео Галерей</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#FAF6EF]/75">
              Бүтээгдэхүүний бодит хэрэглээ, гэрийн эмх цэгц, гал тогооны ухаалаг шийдлүүд болон
              амьдралын хэв маягийн цуврал бичлэгүүд.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={shop.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E86F2D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D94F3D]"
            >
              <Instagram className="h-4 w-4" />
              <span>Instagram Reels</span>
            </a>
            <a
              href={shop.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <Facebook className="h-4 w-4" />
              <span>Facebook Видео</span>
            </a>
            <a
              href={shop.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <Youtube className="h-4 w-4 text-[#D94F3D]" />
              <span>YouTube Суваг</span>
            </a>
          </div>
        </div>

        {/* Main Screen */}
        {featured && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-black lg:col-span-8">
              <div className="relative aspect-video w-full">
                {playingInline ? (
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
                    onClick={() => setPlayingInline(true)}
                    className="group relative block h-full w-full"
                  >
                    <img
                      src={featured.thumbnail}
                      alt={featured.title}
                      className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E86F2D] text-white shadow-2xl transition-transform group-hover:scale-110">
                        <Play className="h-8 w-8 fill-current ml-1" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-white/6 p-6 lg:col-span-4">
              <div>
                <span className="rounded-full bg-[#E5B53B] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1B113B]">
                  {getCollectionMeta(featured.collectionKey).titleMn.split(" ")[0]}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF6EF]/80">
                  {featured.description}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <Link
                  href={`/shop?collection=${featured.collectionKey}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E86F2D] py-3 text-xs font-semibold text-white hover:bg-[#D94F3D]"
                >
                  <span>Холбогдох бүтээгдэхүүн үзэх</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={featured.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                >
                  <span>YouTube дээр нээх</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            filter === "all"
              ? "bg-[#2B1C5A] text-white"
              : "border border-[#2B1C5A]/15 bg-white text-[#19142B] hover:border-[#2B1C5A]"
          }`}
        >
          Бүх бичлэг ({videos.length})
        </button>
        {COLLECTION_META.filter((c) => videos.some((v) => v.collectionKey === c.key)).map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setFilter(c.key)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              filter === c.key
                ? "bg-[#2B1C5A] text-white"
                : "border border-[#2B1C5A]/15 bg-white text-[#19142B] hover:border-[#2B1C5A]"
            }`}
          >
            {c.titleMn}
          </button>
        ))}
      </div>

      {/* Full Video Grid */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleVideos.map((v) => (
          <article
            key={v.id}
            className="glaze-card flex flex-col overflow-hidden rounded-3xl border border-[#2B1C5A]/10 bg-white"
          >
            <button
              type="button"
              onClick={() => {
                setFeaturedId(v.id);
                setPlayingInline(true);
                setActiveVideo(v);
              }}
              className="group relative aspect-video w-full overflow-hidden bg-black text-left"
            >
              <img
                src={v.thumbnail}
                alt={v.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#1B113B]/35 transition-colors group-hover:bg-[#1B113B]/20">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E86F2D] text-white shadow-lg transition-transform group-hover:scale-110">
                  <Play className="h-6 w-6 fill-current ml-0.5" />
                </span>
              </div>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E86F2D]">
                  {getCollectionMeta(v.collectionKey).titleMn}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#19142B]">{v.title}</h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5E5573]">
                  {v.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#2B1C5A]/8 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveVideo(v)}
                  className="text-xs font-semibold text-[#2B1C5A] hover:text-[#E86F2D]"
                >
                  Бичлэг тоглуулах →
                </button>
                <Link
                  href={`/shop?collection=${v.collectionKey}`}
                  className="text-xs font-medium text-[#4E7C6B] hover:underline"
                >
                  Бараа үзэх
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
