"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart, Package, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

export default function AccountPage() {
  const { orders, wishlist, cartCount } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-7 sm:p-10">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF8800]/15 text-[#FF8800]">
            <User className="h-7 w-7" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8800]">
              Player Profile
            </p>
            <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Миний бүртгэл &amp; Захиалгууд
            </h1>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Link
            href="/orders"
            className="rounded-2xl border border-white/10 bg-[#110822] p-4 hover:border-[#FF8800]"
          >
            <Package className="h-5 w-5 text-[#FF8800]" />
            <p className="mt-2 font-display text-2xl font-bold">{orders.length}</p>
            <p className="text-xs text-[#B6A9CE]">Захиалга</p>
          </Link>
          <Link
            href="/wishlist"
            className="rounded-2xl border border-white/10 bg-[#110822] p-4 hover:border-[#F45D48]"
          >
            <Heart className="h-5 w-5 text-[#F45D48]" />
            <p className="mt-2 font-display text-2xl font-bold">{wishlist.length}</p>
            <p className="text-xs text-[#B6A9CE]">Хадгалсан</p>
          </Link>
          <Link
            href="/cart"
            className="rounded-2xl border border-white/10 bg-[#110822] p-4 hover:border-[#28A76B]"
          >
            <ShoppingBag className="h-5 w-5 text-[#28A76B]" />
            <p className="mt-2 font-display text-2xl font-bold">{cartCount}</p>
            <p className="text-xs text-[#B6A9CE]">Сагсанд</p>
          </Link>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">Сүүлийн захиалгууд</h2>
          <Link href="/orders" className="text-xs font-bold text-[#FF8800] hover:underline">
            Бүгдийг харах →
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#B6A9CE]">
            <p>Одоогоор захиалга бүртгэгдээгүй байна.</p>
            <Link
              href="/shop"
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#FF8800] px-5 py-2.5 text-xs font-bold text-[#110822]"
            >
              <span>Тоглоом үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {orders.slice(0, 5).map((o) => (
              <Link
                key={o.orderNumber}
                href={`/orders/${encodeURIComponent(o.orderNumber)}`}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#110822] p-4 hover:border-[#FF8800]"
              >
                <div>
                  <p className="font-mono text-sm font-bold text-[#FF8800]">{o.orderNumber}</p>
                  <p className="text-xs text-[#B6A9CE]">
                    {o.deliveryZoneLabel} · {o.items.length} төрлийн тоглоом
                  </p>
                </div>
                <span className="font-display text-sm font-bold text-white">
                  {formatMnt(o.totalMnt)}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
