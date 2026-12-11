"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Heart,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, toggleWishlist, isWishlisted, setCartDrawerOpen } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const liked = isWishlisted(product.id);
  const price = getEffectivePrice(product);
  const images = product.images.length > 0 ? product.images : ["/images/randomgames-logo.png"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#B6A9CE]">
        <Link href="/" className="hover:text-white">
          Нүүр
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-white">
          Бүх тоглоом
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#FF8800]">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Gallery */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#1B0D36] p-4">
            <div className="overflow-hidden rounded-2xl bg-[#110822]">
              <img
                src={images[activeImage] || images[0]}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border transition-all ${
                      activeImage === idx
                        ? "border-[#FF8800] ring-2 ring-[#FF8800]/30"
                        : "border-white/12 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap gap-2">
              {product.categoryNames.map((cat) => (
                <span
                  key={cat}
                  className="rounded-lg bg-[#FF8800]/18 px-3 py-1 text-xs font-bold text-[#FF8800]"
                >
                  {cat}
                </span>
              ))}
              <span className="rounded-lg bg-white/8 px-3 py-1 text-xs font-semibold text-[#D9CFE8]">
                {product.difficultyLabel}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-4">
              <span className="font-display text-3xl font-extrabold text-[#FF8800]">
                {formatMnt(price)}
              </span>
              <span className="text-xs font-semibold text-[#28A76B]">Бэлэн байгаа</span>
            </div>

            {/* Game Specs */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#1B0D36] p-3.5">
                <Users className="h-4 w-4 text-[#FF8800]" />
                <p className="mt-1.5 text-[11px] text-[#B6A9CE]">Тоглогчид</p>
                <p className="text-sm font-bold text-white">{product.playersLabel}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#1B0D36] p-3.5">
                <Clock className="h-4 w-4 text-[#9F6BFF]" />
                <p className="mt-1.5 text-[11px] text-[#B6A9CE]">Хугацаа</p>
                <p className="text-sm font-bold text-white">{product.durationLabel}</p>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/10 bg-[#1B0D36] p-3.5 sm:col-span-1">
                <ShieldCheck className="h-4 w-4 text-[#28A76B]" />
                <p className="mt-1.5 text-[11px] text-[#B6A9CE]">Төрөл</p>
                <p className="text-sm font-bold text-white">{product.difficultyLabel}</p>
              </div>
            </div>

            {/* Description & Rules */}
            <div className="mt-5 rounded-3xl border border-white/10 bg-[#1B0D36] p-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF8800]">
                Тоглоомын тухай &amp; Дүрэм
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D9CFE8]">
                {product.description || product.shortDescription}
              </p>

              {product.rulesHighlights.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-[#B6A9CE]">
                  {product.rulesHighlights.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#28A76B]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Quantity + Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl border border-white/15 bg-[#1B0D36] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, quantity);
                  setCartDrawerOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF8800] px-6 py-3.5 text-sm font-bold text-[#110822] shadow-lg shadow-[#FF8800]/25 hover:bg-[#FF9D2E]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Сагсанд нэмэх · {formatMnt(price * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хадгалах"
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                  liked
                    ? "border-[#F45D48] bg-[#F45D48] text-white"
                    : "border-white/15 bg-[#1B0D36] text-white hover:border-[#F45D48]"
                }`}
              >
                <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#B6A9CE]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#FF8800]" />
                УБ 24–48 цагт (7,000₮) · 100k+ ҮНЭГҮЙ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-4 w-4 text-[#9F6BFF]" />
                Захиалга &amp; лавлах: 8911-7595
              </span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-white/10 pt-12">
          <h2 className="font-display text-2xl font-bold text-white">
            Өөр <span className="text-[#FF8800]">сонирхолтой тоглоомууд</span>
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
