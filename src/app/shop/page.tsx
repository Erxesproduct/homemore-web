import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProducts, getBrands } from "@/lib/catalog";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Бүх бараа — 630+ Гэр ахуй & Европ декор",
  description:
    "Home&more Mongolia онлайн дэлгүүрийн бүх 630 бүтээгдэхүүн — Kersten B.V., Bloomingville, Lodge Cast Iron, EKO, ORCA, Barska.",
};

export default function ShopPage() {
  const products = getAllProducts();
  const brands = getBrands();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#5E5573]">
          Каталог ачаалж байна...
        </div>
      }
    >
      <ShopCatalogClient products={products} brands={brands} />
    </Suspense>
  );
}
