"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { getAllProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const products = getAllProducts().filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold text-[#19142B]">
        Хүслийн <span className="italic text-[#2B1C5A]">жагсаалт</span> ({products.length})
      </h1>

      {products.length === 0 ? (
        <div className="mt-10 rounded-[2rem] border border-[#2B1C5A]/10 bg-white py-16 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#D94F3D]/50" />
          <p className="mt-4 font-display text-2xl font-bold text-[#2B1C5A]">
            Хадгалсан бүтээгдэхүүн алга байна
          </p>
          <p className="mt-2 text-sm text-[#5E5573]">
            Таалагдсан ваар, шаазан, гэр ахуйн бүтээгдэхүүнийхээ зүрхэн дээр дарж хадгалаарай.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2B1C5A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E86F2D]"
          >
            <span>Бүтээгдэхүүн сонгох</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
