"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Heart, ShoppingBag, Users, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [activeImage, setActiveImage] = useState(0);

  const product = quickViewProduct;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => {
            setActiveImage(0);
            setQuickViewProduct(null);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1B0D36] text-white shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setActiveImage(0);
                setQuickViewProduct(null);
              }}
              aria-label="Хаах"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-black/50 text-white hover:bg-[#FF8800] hover:text-[#110822] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col justify-between bg-[#110822] p-5">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.name}
                  className="aspect-square w-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border transition-all ${
                        activeImage === idx
                          ? "border-[#FF8800] ring-2 ring-[#FF8800]/30"
                          : "border-white/15 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between p-6">
              <div>
                <span className="rounded-lg bg-[#FF8800]/18 px-3 py-1 text-[11px] font-bold text-[#FF8800]">
                  {product.categoryName}
                </span>

                <h3 className="mt-3 font-display text-2xl font-bold text-white">{product.name}</h3>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-2xl font-extrabold text-[#FF8800]">
                    {formatMnt(getEffectivePrice(product))}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#D9CFE8]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 px-2.5 py-1">
                    <Users className="h-3.5 w-3.5 text-[#FF8800]" />
                    {product.playersLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 px-2.5 py-1">
                    <Clock className="h-3.5 w-3.5 text-[#9F6BFF]" />
                    {product.durationLabel}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#B6A9CE]">
                  {product.description || product.shortDescription}
                </p>

                {product.rulesHighlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs text-[#D9CFE8]">
                    {product.rulesHighlights.slice(0, 2).map((rule) => (
                      <li key={rule} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28A76B]" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, 1);
                      setQuickViewProduct(null);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF8800] px-5 py-3.5 text-sm font-bold text-[#110822] hover:bg-[#FF9D2E]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Сагсанд нэмэх</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Хадгалах"
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                      isWishlisted(product.id)
                        ? "border-[#F45D48] bg-[#F45D48] text-white"
                        : "border-white/15 bg-white/5 text-white hover:border-[#F45D48]"
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted(product.id) ? "fill-current" : ""}`} />
                  </button>
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2.5 text-xs font-semibold text-[#D9CFE8] hover:bg-white/8 hover:text-white"
                >
                  <span>Дүрэм &amp; Дэлгэрэнгүй үзэх</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
