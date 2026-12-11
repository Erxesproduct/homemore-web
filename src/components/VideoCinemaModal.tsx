"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Film, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { getCollectionMeta, getOfficialVideos } from "@/lib/catalog";

export function VideoCinemaModal() {
  const { activeVideo, setActiveVideo } = useStore();
  const allVideos = getOfficialVideos();

  return (
    <AnimatePresence>
      {activeVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120B29]/88 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#1B113B] text-[#FAF6EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <Film className="h-4 w-4 shrink-0 text-[#E5B53B]" />
                <p className="truncate text-sm font-semibold text-white">{activeVideo.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Бичлэг хаах"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E86F2D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 16:9 YouTube Player */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                key={activeVideo.id}
                src={`${activeVideo.embedUrl}&autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>

            {/* Description & Linked Collection */}
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5B53B]">
                  Home&amp;more Албан ёсны бичлэг
                </p>
                <p className="mt-1 text-sm text-[#FAF6EF]/80">{activeVideo.description}</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  href={`/shop?collection=${activeVideo.collectionKey}`}
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E86F2D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#D94F3D] transition-colors"
                >
                  <span>{getCollectionMeta(activeVideo.collectionKey).titleMn.split(" ")[0]} үзэх</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={activeVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Quick playlist strip */}
            {allVideos.length > 1 && (
              <div className="border-t border-white/10 bg-[#140C2E] px-5 py-3">
                <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
                  {allVideos.slice(0, 8).map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveVideo(v)}
                      className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                        v.id === activeVideo.id
                          ? "border-[#E5B53B] bg-[#E5B53B] font-semibold text-[#1B113B]"
                          : "border-white/12 bg-white/5 text-white/80 hover:bg-white/12"
                      }`}
                    >
                      <span className="max-w-[160px] truncate">{v.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
