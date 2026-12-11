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
      <h1 className="font-display text-3xl font-extrabold text-white">
        Хадгалсан <span className="text-[#FF8800]">тоглоомууд</span> ({products.length})
      </h1>

      {products.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/10 bg-[#1B0D36] py-16 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#F45D48]/60" />
          <p className="mt-4 font-display text-xl font-bold text-white">
            Хадгалсан тоглоом алга байна
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-6 py-3 text-xs font-bold text-[#110822]"
          >
            <span>Тоглоом сонгох</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
