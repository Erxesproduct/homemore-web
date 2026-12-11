import React from "react";
import type { Metadata } from "next";
import { getOfficialVideos, getShopMeta } from "@/lib/catalog";
import { VideosPageClient } from "@/components/VideosPageClient";

export const metadata: Metadata = {
  title: "Албан ёсны бичлэгүүд — Home&more Video Cinema",
  description:
    "Home&more Mongolia албан ёсны бичлэгүүд, бүтээгдэхүүний танилцуулга, гэрийн эмх цэгц ба амьдралын хэв маягийн цувралууд.",
};

export default function VideosPage() {
  const videos = getOfficialVideos();
  const shop = getShopMeta();
  return <VideosPageClient videos={videos} shop={shop} />;
}
