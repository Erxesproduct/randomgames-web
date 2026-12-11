import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CreditCard, FileCheck2, MapPin, Truck } from "lucide-react";
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD_MNT, ORDER_STATUS_FLOW } from "@/lib/order-config";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Хүргэлт, Төлбөр & НӨАТ",
  description:
    "Random Games Mongolia хүргэлтийн нөхцөл (УБ 7,000₮ · 24–48 цаг, Драгон орон нутгийн унаа), QPay болон eBarimt.",
};

export default function DeliveryPage() {
  const shop = getShopMeta();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-7 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF8800]">
          Delivery &amp; Payment Info
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Хүргэлтийн бүс, <span className="text-[#FF8800]">төлбөр &amp; НӨАТ</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B6A9CE]">
          {shop.deliveryPolicy} {shop.paymentPolicy}
        </p>
      </div>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {DELIVERY_ZONES.map((zone) => (
          <div
            key={zone.code}
            className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                {zone.baseFeeMnt === 0 ? (
                  <MapPin className="h-5 w-5 text-[#28A76B]" />
                ) : (
                  <Truck className="h-5 w-5 text-[#FF8800]" />
                )}
                <h2 className="font-bold text-white">{zone.nameMn}</h2>
              </div>
              <span
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                  zone.baseFeeMnt === 0
                    ? "bg-[#28A76B]/20 text-[#28A76B]"
                    : "bg-[#FF8800]/18 text-[#FF8800]"
                }`}
              >
                {zone.baseFeeMnt === 0 ? "0₮" : formatMnt(zone.baseFeeMnt)}
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold text-[#FF8800]">{zone.estimatedTimeMn}</p>
            <p className="mt-2 text-sm text-[#B6A9CE]">{zone.coverageMn}</p>
          </div>
        ))}
      </section>

      <p className="mt-3 text-xs text-[#B6A9CE]">
        * Улаанбаатар хот дотор {formatMnt(FREE_DELIVERY_THRESHOLD_MNT)}-с дээш захиалгад хүргэлт ҮНЭГҮЙ.
      </p>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
          <CreditCard className="h-6 w-6 text-[#FF8800]" />
          <h3 className="mt-3 font-display text-xl font-bold text-white">
            QPay &amp; Дансны шилжүүлэг
          </h3>
          <p className="mt-2 text-sm text-[#B6A9CE]">{shop.paymentPolicy}</p>
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#110822] p-4 text-xs">
            <p className="font-bold text-white">{shop.bankTransfer.bankName}</p>
            <p className="mt-1 font-mono text-lg font-bold text-[#FF8800]">
              {shop.bankTransfer.accountNumber}
            </p>
            <p className="mt-0.5 text-[#B6A9CE]">Хүлээн авагч: {shop.bankTransfer.accountName}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
          <FileCheck2 className="h-6 w-6 text-[#28A76B]" />
          <h3 className="mt-3 font-display text-xl font-bold text-white">
            eBarimt НӨАТ &amp; Буцаалтын нөхцөл
          </h3>
          <p className="mt-2 text-sm text-[#B6A9CE]">
            Хувь хүн (B2C) болон байгууллага (B2B 7 оронтой РД) аль ч төрлөөр eBarimt баримт олгоно.
          </p>
          <p className="mt-3 text-xs text-[#D9CFE8]">
            <strong>Солих/буцаах:</strong> {shop.termsOfService}
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-white/10 bg-[#1B0D36] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-white">Захиалгын 7 төлөв</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ORDER_STATUS_FLOW.filter((s) => s.stepIndex > 0).map((s) => (
            <div key={s.code} className="rounded-2xl border border-white/8 bg-[#110822] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF8800] text-xs font-extrabold text-[#110822]">
                {s.stepIndex}
              </span>
              <h3 className="mt-2 text-sm font-bold text-white">{s.labelMn}</h3>
              <p className="mt-1 text-xs text-[#B6A9CE]">{s.descriptionMn}</p>
            </div>
          ))}
        </div>

        <div className="mt-7">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-6 py-3 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E]"
          >
            <span>Тоглоом сонгох</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
