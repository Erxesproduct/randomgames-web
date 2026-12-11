"use client";

import React from "react";
import Link from "next/link";
import { Clock, Eye, Heart, ShoppingBag, Users } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const liked = isWishlisted(product.id);
  const price = getEffectivePrice(product);
  const primaryImg = product.images[0] || "/images/randomgames-logo.png";
  const secondaryImg = product.images[1] || null;

  return (
    <article className="game-card group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1B0D36]">
      {/* Visual Frame */}
      <div className="relative aspect-square overflow-hidden bg-[#241247]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover transition-all duration-500 ${
              secondaryImg
                ? "group-hover:scale-105 group-hover:opacity-0"
                : "group-hover:scale-105"
            }`}
          />
          {secondaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} — тоглоомын зураг`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Top badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-lg bg-[#110822]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FF8800] backdrop-blur-sm">
            {product.difficultyLabel}
          </span>
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Хадгалах"
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl backdrop-blur-sm transition-colors ${
            liked
              ? "bg-[#F45D48] text-white"
              : "bg-[#110822]/75 text-white hover:bg-[#F45D48]"
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
        </button>

        {/* Floating Quick Actions */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF8800] py-2.5 text-xs font-bold text-[#110822] shadow-lg hover:bg-[#FF9D2E]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Сагсанд</span>
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Шууд харах"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#110822]/90 text-white hover:bg-white hover:text-[#110822] transition-colors"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Info Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#B6A9CE]">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3 w-3 text-[#FF8800]" />
              {product.playersLabel}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#9F6BFF]" />
              {product.durationLabel}
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="mt-1.5 block font-display text-base font-bold text-white group-hover:text-[#FF8800] transition-colors"
          >
            {product.name}
          </Link>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#B6A9CE]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
          <span className="rounded-lg bg-[#FF8800]/15 px-2.5 py-1 font-display text-sm font-extrabold text-[#FF8800]">
            {formatMnt(price)}
          </span>
          <span className="text-[11px] font-medium text-[#28A76B]">Бэлэн</span>
        </div>
      </div>
    </article>
  );
}
