"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

const FREE_DELIVERY_THRESHOLD = 100000;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setCartDrawerOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#1B0D36] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#FF8800]" />
                <h2 className="font-display text-base font-bold">Таны сагс ({cartCount})</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Хаах"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="border-b border-white/10 bg-[#110822] px-5 py-3">
              <div className="flex items-center gap-2 text-xs text-[#D9CFE8]">
                <Truck className="h-4 w-4 shrink-0 text-[#FF8800]" />
                {remaining === 0 && cartSubtotal > 0 ? (
                  <span className="font-semibold text-[#28A76B]">
                    Улаанбаатар хот дотор ҮНЭГҮЙ хүргэлт идэвхжлээ!
                  </span>
                ) : (
                  <span>
                    Дахин <strong className="text-[#FF8800]">{formatMnt(remaining)}</strong> нэмбэл УБ ҮНЭГҮЙ хүргэлттэй
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF8800] to-[#28A76B] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/8 text-[#FF8800]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-lg font-bold">Сагс хоосон байна</p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#B6A9CE]">
                    Хосууд болон найзуудын оройг чимэх тоглоомуудаас сонгоорой.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartDrawerOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-6 py-3 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E]"
                  >
                    <span>Тоглоом сонгох</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {cart.map((item) => (
                    <li
                      key={`${item.productId}-${item.selectedOption || ""}`}
                      className="flex gap-3.5 rounded-2xl border border-white/10 bg-[#241247] p-3"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setCartDrawerOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#110822]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setCartDrawerOpen(false)}
                            className="line-clamp-1 text-sm font-bold text-white hover:text-[#FF8800]"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-[11px] text-[#B6A9CE]">{item.categoryName}</p>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#FF8800]">
                            {formatMnt(item.unitPrice * item.quantity)}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 hover:bg-white/10"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 hover:bg-white/10"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.selectedOption)}
                              className="ml-1 flex h-7 w-7 items-center justify-center rounded-lg text-[#F45D48] hover:bg-[#F45D48]/15"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-white/10 bg-[#110822] p-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#B6A9CE]">Нийт дүн</span>
                  <span className="font-display text-2xl font-extrabold text-[#FF8800]">
                    {formatMnt(cartSubtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#B6A9CE]">
                  QPay болон дансны шилжүүлэг, eBarimt НӨАТ-ийн баримттай.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={() => setCartDrawerOpen(false)}
                    className="flex items-center justify-center rounded-xl border border-white/15 py-3 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Сагс харах
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setCartDrawerOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FF8800] py-3 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E]"
                  >
                    <span>Захиалах</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
