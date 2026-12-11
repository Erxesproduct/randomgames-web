"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";

export default function OrdersPage() {
  const router = useRouter();
  const { orders } = useStore();
  const [lookup, setLookup] = useState("");

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    if (!lookup.trim()) return;
    router.push(`/orders/${encodeURIComponent(lookup.trim())}`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-7 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8800]">Order Tracking</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-white">
          Захиалга хянах &amp; Баримт
        </h1>
        <form onSubmit={handleLookup} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B6A9CE]" />
            <input
              type="text"
              value={lookup}
              onChange={(e) => setLookup(e.target.value)}
              placeholder="Захиалгын дугаар (ж: RG-20261211-1234)"
              className="w-full rounded-xl border border-white/12 bg-[#110822] py-3 pl-11 pr-4 text-sm text-white focus:border-[#FF8800] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#FF8800] px-6 py-3 text-sm font-bold text-[#110822] hover:bg-[#FF9D2E]"
          >
            Шалгах
          </button>
        </form>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-xl font-bold text-white">
          Таны сүүлийн захиалгууд ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-white/10 bg-[#1B0D36] py-14 text-center">
            <Package className="mx-auto h-9 w-9 text-[#FF8800]/50" />
            <p className="mt-3 text-sm text-[#B6A9CE]">Одоогоор захиалга бүртгэгдээгүй байна.</p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-6 py-2.5 text-xs font-bold text-[#110822]"
            >
              <span>Тоглоом сонгох</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {orders.map((order) => {
              const meta = getOrderStatusMeta(order.status);
              return (
                <Link
                  key={order.orderNumber}
                  href={`/orders/${encodeURIComponent(order.orderNumber)}`}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#1B0D36] p-5 hover:border-[#FF8800] sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-bold text-[#FF8800]">
                        {order.orderNumber}
                      </span>
                      <span className="rounded-lg bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {meta.labelMn}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#B6A9CE]">
                      {order.deliveryZoneLabel} · {order.items.length} төрлийн тоглоом
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-base font-bold text-white">
                      {formatMnt(order.totalMnt)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#FF8800]" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
