"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CreditCard,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import {
  calculateDeliveryFee,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  getDeliveryZone,
} from "@/lib/order-config";
import type { DeliveryZoneCode, EbarimtType, OrderRecord, PaymentMethodCode } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const shop = getShopMeta();
  const { cart, cartSubtotal, clearCart, saveOrder } = useStore();

  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState(DELIVERY_ZONES[0].districts[0]);
  const [addressLine, setAddressLine] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedZone = getDeliveryZone(deliveryZone);
  const { feeMnt: deliveryFeeMnt, freeDeliveryApplied } = calculateDeliveryFee(
    deliveryZone,
    cartSubtotal
  );
  const totalMnt = cartSubtotal + deliveryFeeMnt;

  function handleZoneChange(code: DeliveryZoneCode) {
    setDeliveryZone(code);
    const cfg = getDeliveryZone(code);
    setDistrict(cfg.districts[0] || "");
    if (code === "pickup_khan_uul" && !addressLine.trim()) {
      setAddressLine("УБ хот, Хан-Уул дүүрэг (өөрөө авах)");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }
    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setError("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            selectedOption: i.selectedOption,
          })),
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            city: deliveryZone === "countryside_dragon" ? district : "Улаанбаатар",
            district,
            addressLine: addressLine.trim(),
            notes: notes.trim() || undefined,
          },
        }),
      });

      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (!res.ok || !data.order) {
        throw new Error(data.error || "Захиалга илгээхэд алдаа гарлаа.");
      }

      saveOrder(data.order);
      clearCart();
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа.");
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-12">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#FF8800]/60" />
          <h1 className="mt-4 font-display text-2xl font-bold text-white">Сагс хоосон байна</h1>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-6 py-3 text-xs font-bold text-[#110822]"
          >
            <span>Тоглоом сонгох</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF8800]">
          Checkout · QPay &amp; eBarimt
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
          Захиалга <span className="text-[#FF8800]">баталгаажуулах</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {error && (
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#F45D48]/40 bg-[#F45D48]/15 px-4 py-3 text-sm text-[#FFB5AA]">
              <AlertCircle className="h-4 w-4 shrink-0 text-[#F45D48]" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. Delivery */}
          <section className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Truck className="h-5 w-5 text-[#FF8800]" />
              <span>1. Хүргэлтийн сонголт</span>
            </h2>
            <div className="mt-4 space-y-3">
              {DELIVERY_ZONES.map((zone) => {
                const active = deliveryZone === zone.code;
                const isFree =
                  zone.baseFeeMnt === 0 ||
                  (zone.code === "ub_standard" && cartSubtotal >= FREE_DELIVERY_THRESHOLD_MNT);
                return (
                  <button
                    key={zone.code}
                    type="button"
                    onClick={() => handleZoneChange(zone.code)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-[#FF8800] bg-[#FF8800]/10"
                        : "border-white/10 bg-[#110822] hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white">{zone.nameMn}</span>
                      <span className="shrink-0 rounded-lg bg-[#FF8800] px-2.5 py-0.5 text-xs font-extrabold text-[#110822]">
                        {isFree ? "ҮНЭГҮЙ" : formatMnt(zone.baseFeeMnt)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#B6A9CE]">{zone.estimatedTimeMn}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Customer */}
          <section className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <MapPin className="h-5 w-5 text-[#9F6BFF]" />
              <span>2. Хүлээн авагчийн мэдээлэл</span>
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#B6A9CE]">Нэр *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ж: Б.Анар"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm text-white focus:border-[#FF8800] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#B6A9CE]">Утас *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="8911XXXX"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm text-white focus:border-[#FF8800] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#B6A9CE]">Имэйл</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm text-white focus:border-[#FF8800] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#B6A9CE]">Дүүрэг / Аймаг</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm text-white focus:border-[#FF8800] focus:outline-none"
                >
                  {selectedZone.districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#B6A9CE]">Дэлгэрэнгүй хаяг *</label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Хороо, хотхон, байр, орц, тоот..."
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm text-white focus:border-[#FF8800] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#B6A9CE]">Тэмдэглэл</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Хүргэлтийн нэмэлт мэдээлэл..."
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm text-white focus:border-[#FF8800] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 3. Payment */}
          <section className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <CreditCard className="h-5 w-5 text-[#FF8800]" />
              <span>3. Төлбөрийн хэлбэр</span>
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("qpay")}
                className={`rounded-2xl border p-4 text-left ${
                  paymentMethod === "qpay"
                    ? "border-[#FF8800] bg-[#FF8800]/10"
                    : "border-white/10 bg-[#110822]"
                }`}
              >
                <p className="text-sm font-bold text-white">QPay (Бүх банкны апп)</p>
                <p className="mt-1 text-xs text-[#B6A9CE]">Хаан, Голомт, ХХБ, Хас, SocialPay</p>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("bank_transfer")}
                className={`rounded-2xl border p-4 text-left ${
                  paymentMethod === "bank_transfer"
                    ? "border-[#FF8800] bg-[#FF8800]/10"
                    : "border-white/10 bg-[#110822]"
                }`}
              >
                <p className="text-sm font-bold text-white">Дансны шилжүүлэг</p>
                <p className="mt-1 text-xs text-[#B6A9CE]">
                  {shop.bankTransfer.bankName}: {shop.bankTransfer.accountNumber}
                </p>
              </button>
            </div>
          </section>

          {/* 4. eBarimt */}
          <section className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <ShieldCheck className="h-5 w-5 text-[#28A76B]" />
              <span>4. НӨАТ баримт (eBarimt)</span>
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEbarimtType("individual")}
                className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs font-bold ${
                  ebarimtType === "individual"
                    ? "border-[#FF8800] bg-[#FF8800] text-[#110822]"
                    : "border-white/12 bg-[#110822] text-white"
                }`}
              >
                <User className="h-4 w-4" />
                <span>Хувь хүн (B2C)</span>
              </button>
              <button
                type="button"
                onClick={() => setEbarimtType("organization")}
                className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs font-bold ${
                  ebarimtType === "organization"
                    ? "border-[#FF8800] bg-[#FF8800] text-[#110822]"
                    : "border-white/12 bg-[#110822] text-white"
                }`}
              >
                <Building2 className="h-4 w-4" />
                <span>Байгууллага (B2B)</span>
              </button>
            </div>

            {ebarimtType === "organization" && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#B6A9CE]">
                    Байгууллагын РД (7 оронтой) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={7}
                    value={companyRegister}
                    onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                    placeholder="5123456"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 font-mono text-sm text-white focus:border-[#FF8800] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#B6A9CE]">Байгууллагын нэр</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ж: Компани ХХК"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm text-white focus:border-[#FF8800] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-white/12 bg-[#1B0D36] p-6">
            <h2 className="font-display text-xl font-bold text-white">
              Таны захиалга ({cart.length})
            </h2>

            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto border-b border-white/10 pb-4">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedOption || ""}`}
                  className="flex items-center gap-3 text-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-white">{item.name}</p>
                    <p className="text-xs text-[#B6A9CE]">
                      {item.quantity} × {formatMnt(item.unitPrice)}
                    </p>
                  </div>
                  <span className="shrink-0 font-bold text-[#FF8800]">
                    {formatMnt(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-b border-white/10 pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#B6A9CE]">Тоглоомын дүн</span>
                <span className="font-bold">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#B6A9CE]">Хүргэлт</span>
                <span className={`font-bold ${freeDeliveryApplied ? "text-[#28A76B]" : ""}`}>
                  {freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(deliveryFeeMnt)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#B6A9CE]">
                <span>НӨАТ (10% багтсан)</span>
                <span>{formatMnt(Math.round(totalMnt / 11))}</span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-sm font-bold text-white">Нийт төлөх</span>
              <span className="font-display text-2xl font-extrabold text-[#FF8800]">
                {formatMnt(totalMnt)}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF8800] py-4 text-sm font-extrabold text-[#110822] shadow-lg shadow-[#FF8800]/25 hover:bg-[#FF9D2E] disabled:opacity-60"
            >
              <span>{submitting ? "Захиалга үүсгэж байна..." : "Захиалга баталгаажуулах"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 text-center text-[11px] text-[#B6A9CE]">
              Лавлах утас: {shop.phone} · {shop.address}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
