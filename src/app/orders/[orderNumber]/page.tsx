"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  Printer,
  QrCode,
  Receipt,
  ShieldAlert,
  Truck,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import { getOrderStatusMeta, ORDER_STATUS_FLOW } from "@/lib/order-config";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { getSavedOrder } = useStore();
  const shop = getShopMeta();

  const order = getSavedOrder(orderNumber);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-10">
          <Receipt className="mx-auto h-10 w-10 text-[#FF8800]/60" />
          <h1 className="mt-4 font-display text-2xl font-bold text-white">
            Захиалга: {orderNumber}
          </h1>
          <p className="mt-2 text-sm text-[#B6A9CE]">
            Энэ төхөөрөмжийн санах ойд захиалгын мэдээлэл алга байна. Та <strong>{shop.phone}</strong>{" "}
            дугаараар холбогдон захиалгаа лавлана уу.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/orders"
              className="rounded-xl bg-[#FF8800] px-6 py-2.5 text-xs font-bold text-[#110822]"
            >
              Захиалгууд
            </Link>
            <Link
              href="/shop"
              className="rounded-xl border border-white/15 px-6 py-2.5 text-xs font-semibold text-white"
            >
              Дэлгүүр рүү
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const statusMeta = getOrderStatusMeta(order.status);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#FF8800]/30 bg-[#1B0D36] p-7 sm:flex-row sm:items-center sm:p-10">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#28A76B] px-3 py-1 text-[11px] font-bold text-white">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{statusMeta.labelMn}</span>
          </span>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Захиалга амжилттай бүртгэгдлээ!
          </h1>
          <p className="mt-1 font-mono text-sm text-[#FF8800]">{order.orderNumber}</p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 self-start rounded-xl bg-[#FF8800] px-5 py-2.5 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E] sm:self-auto"
        >
          <Printer className="h-4 w-4" />
          <span>Баримт хэвлэх</span>
        </button>
      </div>

      {/* Status Timeline */}
      <div className="mt-6 rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B6A9CE]">Захиалгын явц</p>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-6">
          {ORDER_STATUS_FLOW.filter((s) => s.stepIndex > 0).map((s) => {
            const done = s.stepIndex <= statusMeta.stepIndex;
            return (
              <div
                key={s.code}
                className={`rounded-2xl p-3 text-xs ${
                  done
                    ? "bg-[#FF8800] text-[#110822] font-bold"
                    : "border border-white/8 bg-[#110822] text-[#B6A9CE]"
                }`}
              >
                <span>0{s.stepIndex}</span>
                <p className="mt-1 leading-snug">{s.labelMn}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* QPay + eBarimt */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <QrCode className="h-5 w-5 text-[#FF8800]" />
            <span>{order.paymentMethod === "qpay" ? "QPay төлбөр" : "Дансны шилжүүлэг"}</span>
          </h2>

          {order.paymentMethod === "qpay" && order.qpayInvoice ? (
            <div className="mt-4">
              {order.qpayInvoice.mode === "architecture_preview" && (
                <div className="mb-4 flex items-start gap-2 rounded-2xl bg-[#FF8800]/15 p-3 text-xs text-[#FFD6A5]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8800]" />
                  <span>
                    <strong>QPay Architecture Preview:</strong> Бодит QR идэвхжүүлэхийн тулд erxes
                    админы <code>Settings → Payments → QPay</code> хэсэгт тохируулна.
                  </span>
                </div>
              )}

              {order.qpayInvoice.qrImageUrl ? (
                <img
                  src={order.qpayInvoice.qrImageUrl}
                  alt="QPay QR"
                  className="mx-auto h-48 w-48 rounded-2xl bg-white p-2"
                />
              ) : (
                <div className="rounded-2xl border border-dashed border-white/20 bg-[#110822] p-4 text-center">
                  <QrCode className="mx-auto h-14 w-14 text-[#FF8800]/70" />
                  <p className="mt-2 font-mono text-[11px] break-all text-[#B6A9CE]">
                    {order.qpayInvoice.invoiceId}
                  </p>
                </div>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2">
                {order.qpayInvoice.deepLinks.slice(0, 6).map((bank) => (
                  <a
                    key={bank.name}
                    href={bank.link}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#110822] px-3 py-2 text-xs font-semibold text-white hover:border-[#FF8800]"
                  >
                    <span>{bank.description}</span>
                    <ExternalLink className="h-3 w-3 text-[#FF8800]" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#110822] p-4 text-sm">
              <p className="font-bold text-white">{shop.bankTransfer.bankName}</p>
              <p className="mt-1 font-mono text-xl font-bold text-[#FF8800]">
                {shop.bankTransfer.accountNumber}
              </p>
              <p className="mt-1 text-xs text-[#B6A9CE]">
                Хүлээн авагч: <strong className="text-white">{shop.bankTransfer.accountName}</strong>
              </p>
              <p className="mt-2 text-xs text-[#B6A9CE]">
                Гүйлгээний утга: <strong className="font-mono text-[#FF8800]">{order.orderNumber}</strong>
              </p>
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <Receipt className="h-5 w-5 text-[#28A76B]" />
            <span>eBarimt НӨАТ баримт</span>
          </h2>

          {order.ebarimt.mode === "architecture_preview" && (
            <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[#28A76B]/15 p-3 text-xs text-[#BCEFD6]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#28A76B]" />
              <span>
                <strong>PosAPI 3.0 Preview:</strong> Бодит ДДТД / сугалаа олгохын тулд{" "}
                <code>Settings → Integrations → eBarimt (PosAPI)</code> хэсгийг холбоно.
              </span>
            </div>
          )}

          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#B6A9CE]">Төрөл</dt>
              <dd className="font-bold text-white">
                {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
              </dd>
            </div>
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <dt className="text-[#B6A9CE]">РД</dt>
                <dd className="font-mono font-bold text-[#FF8800]">{order.ebarimt.companyRegister}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#B6A9CE]">ДДТД</dt>
              <dd className="font-mono text-xs text-white">{order.ebarimt.ddtd}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#B6A9CE]">НӨАТ (10%)</dt>
              <dd className="font-semibold">{formatMnt(order.ebarimt.vatAmountMnt)}</dd>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-2.5">
              <dt className="font-bold text-white">Нийт дүн</dt>
              <dd className="font-display font-bold text-[#FF8800]">
                {formatMnt(order.ebarimt.totalAmountMnt)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Items */}
      <div className="mt-6 rounded-3xl border border-white/10 bg-[#1B0D36] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <h2 className="font-display text-lg font-bold text-white">Захиалсан тоглоомууд</h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#28A76B]">
            <Truck className="h-4 w-4" />
            {order.deliveryZoneLabel}
          </span>
        </div>

        <ul className="mt-4 divide-y divide-white/8">
          {order.items.map((item) => (
            <li
              key={`${item.productId}-${item.selectedOption || ""}`}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-bold text-white">{item.name}</p>
                  <p className="text-xs text-[#B6A9CE]">
                    {item.quantity} × {formatMnt(item.unitPrice)}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-bold text-[#FF8800]">
                {formatMnt(item.unitPrice * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-4 border-t border-white/10 pt-4 text-sm sm:grid-cols-2">
          <div className="text-xs text-[#B6A9CE]">
            <p className="font-bold text-white">Хүлээн авагч</p>
            <p className="mt-1">
              {order.customer.fullName} · {order.customer.phone}
            </p>
            <p>
              {order.customer.city}, {order.customer.district}, {order.customer.addressLine}
            </p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-xs text-[#B6A9CE]">
              Барааны дүн: <strong className="text-white">{formatMnt(order.subtotalMnt)}</strong>
            </p>
            <p className="text-xs text-[#B6A9CE]">
              Хүргэлт:{" "}
              <strong className="text-white">
                {order.freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(order.deliveryFeeMnt)}
              </strong>
            </p>
            <p className="font-display text-2xl font-extrabold text-[#FF8800]">
              Нийт: {formatMnt(order.totalMnt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
