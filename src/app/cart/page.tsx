"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-extrabold text-white">
        Таны <span className="text-[#FF8800]">сагс</span>
      </h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/10 bg-[#1B0D36] py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#FF8800]/60" />
          <p className="mt-4 font-display text-xl font-bold text-white">Сагс хоосон байна</p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-6 py-3 text-xs font-bold text-[#110822]"
          >
            <span>Тоглоом сонгох</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.selectedOption || ""}`}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-[#1B0D36] p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#110822]"
                >
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-base font-bold text-white hover:text-[#FF8800]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-[#B6A9CE]">
                    {item.categoryName} · SKU: {item.sku}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#FF8800]">
                    {formatMnt(item.unitPrice)}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div className="flex items-center gap-1.5 rounded-xl border border-white/15 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white/10"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white/10"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.selectedOption)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-[#F45D48] hover:bg-[#F45D48]/15"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-white/12 bg-[#1B0D36] p-6">
              <h2 className="font-display text-xl font-bold text-white">Захиалгын дүн</h2>
              <div className="mt-4 space-y-2.5 border-b border-white/10 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#B6A9CE]">Барааны дүн</span>
                  <span className="font-bold">{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#B6A9CE]">Хүргэлт</span>
                  <span className="text-xs text-[#28A76B]">7,000₮ (100k+ ҮНЭГҮЙ)</span>
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-sm font-bold">Нийт</span>
                <span className="font-display text-2xl font-extrabold text-[#FF8800]">
                  {formatMnt(cartSubtotal)}
                </span>
              </div>
              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF8800] py-3.5 text-sm font-bold text-[#110822] hover:bg-[#FF9D2E]"
              >
                <span>Төлбөр төлөх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
