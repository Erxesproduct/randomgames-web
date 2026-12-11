"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export interface HydratedBundle {
  id: string;
  titleMn: string;
  badgeMn: string;
  moodColor: string;
  backdropImage: string;
  descriptionMn: string;
  products: Product[];
}

export function GameNightBuilder({ bundles }: { bundles: HydratedBundle[] }) {
  const [activeId, setActiveId] = useState(bundles[0]?.id || "");
  const { addToCart, addBundleToCart } = useStore();
  const active = bundles.find((b) => b.id === activeId) ?? bundles[0];

  if (!active) return null;
  const bundleTotal = active.products.reduce((s, p) => s + getEffectivePrice(p), 0);

  return (
    <section className="dice-grid-bg border-y border-white/10 bg-[#160A2B] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF8800]">
              Game Night Packs
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-4xl">
              Үдшийн уур амьсгалаар <span className="text-[#FF8800]">багцалж сонго</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {bundles.map((b) => {
              const selected = b.id === active.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActiveId(b.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                    selected
                      ? "bg-[#FF8800] text-[#110822] shadow-lg shadow-[#FF8800]/20"
                      : "border border-white/12 bg-[#1B0D36] text-[#D9CFE8] hover:border-white/30"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: selected ? "#110822" : b.moodColor }}
                  />
                  <span>{b.titleMn}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid gap-6 lg:grid-cols-12"
          >
            {/* Mood Visual Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#110822] lg:col-span-5">
              <img
                src={active.backdropImage}
                alt={active.titleMn}
                className="h-full min-h-[260px] w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110822] via-[#110822]/45 to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-[11px] font-bold text-[#110822]"
                  style={{ backgroundColor: active.moodColor }}
                >
                  <Sparkles className="h-3 w-3" />
                  {active.badgeMn}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {active.titleMn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D9CFE8]">
                  {active.descriptionMn}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#1B0D36]/90 p-3.5 backdrop-blur-md">
                  <div>
                    <p className="text-[11px] text-[#B6A9CE]">
                      {active.products.length} тоглоомын иж бүрдэл
                    </p>
                    <p className="font-display text-xl font-extrabold text-[#FF8800]">
                      {formatMnt(bundleTotal)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addBundleToCart(active.products, active.titleMn)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF8800] px-4 py-2.5 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Багцаар сагслах</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Matched Games */}
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {active.products.map((product) => (
                <div
                  key={product.id}
                  className="game-card flex flex-col justify-between rounded-3xl border border-white/10 bg-[#1B0D36] p-3.5"
                >
                  <div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="block aspect-square overflow-hidden rounded-2xl bg-[#241247]"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </Link>
                    <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-[#FF8800]">
                      {product.playersLabel}
                    </p>
                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-1 block font-display text-sm font-bold text-white hover:text-[#FF8800]"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-[11px] text-[#B6A9CE]">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-3">
                    <span className="font-display text-sm font-extrabold text-[#FF8800]">
                      {formatMnt(getEffectivePrice(product))}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      aria-label="Сагсанд нэмэх"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF8800] text-[#110822] hover:bg-[#FF9D2E]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
