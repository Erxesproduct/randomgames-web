"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Dices, ShoppingBag, Sparkles, Users } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface DicePickerHeroProps {
  products: Product[];
}

type MoodFilter = "all" | "couples" | "friends" | "board";

export function DicePickerHero({ products }: DicePickerHeroProps) {
  const { addToCart } = useStore();
  const [mood, setMood] = useState<MoodFilter>("all");
  const [rolling, setRolling] = useState(false);
  const [selectedId, setSelectedId] = useState<number>(products[0]?.id || 588497);
  const [dicePip, setDicePip] = useState(3);

  const pool = products.filter((p) => {
    if (mood === "all") return true;
    if (mood === "couples") return p.categoryIds.includes(79868) || p.categoryIds.includes(79872);
    if (mood === "friends") return p.categoryIds.includes(79870);
    return p.categoryIds.includes(79874);
  });

  const activeProduct = products.find((p) => p.id === selectedId) ?? pool[0] ?? products[0];

  function rollDice() {
    if (rolling || pool.length === 0) return;
    setRolling(true);
    let ticks = 0;
    const interval = setInterval(() => {
      ticks++;
      setDicePip(((ticks + Math.floor(Math.random() * 6)) % 6) + 1);
      const randomCandidate = pool[Math.floor(Math.random() * pool.length)];
      if (randomCandidate) setSelectedId(randomCandidate.id);
      if (ticks >= 8) {
        clearInterval(interval);
        const others = pool.filter((p) => p.id !== selectedId);
        const finalPick =
          others.length > 0
            ? others[Math.floor(Math.random() * others.length)]
            : pool[0];
        if (finalPick) setSelectedId(finalPick.id);
        setRolling(false);
      }
    }, 85);
  }

  return (
    <section className="relative overflow-hidden bg-[#110822]">
      {/* Moody Architectural Backdrop Lighting */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[440px] w-[440px] rounded-full bg-[#FF8800]/16 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#7A3BFF]/20 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Manifesto + Moody Tabletop Lounge Hero Visual */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#FF8800]/30 bg-[#FF8800]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF8800]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Утсаа доош нь тавь · Тоглоомын орой эхэллээ</span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
                Хосууд ба найзуудын{" "}
                <span className="text-[#FF8800]">жинхэнэ</span> ширээний тоглоом.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B6A9CE] sm:text-base">
                Хүүхдийн бус — <strong className="text-white">хосууд, найзууд, оффисын үдэшлэг, лоунж оройд</strong>{" "}
                зориулсан Sling Puck, Magnetic Chess, Ring Toss, Jenga, Hand Football, Uno. 10,000₮–45,000₮, Улаанбаатарт 24–48 цагт хүргэнэ.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-6 py-3.5 text-sm font-bold text-[#110822] shadow-lg shadow-[#FF8800]/25 hover:bg-[#FF9D2E] transition-colors"
                >
                  <span>Бүх тоглоом үзэх</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#dice-picker"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/6 px-5 py-3.5 text-sm font-semibold text-white hover:border-[#FF8800] hover:text-[#FF8800] transition-colors"
                >
                  <Dices className="h-4 w-4 text-[#FF8800]" />
                  <span>Шоо хаяж сонгох</span>
                </a>
              </div>
            </motion.div>

            {/* Editorial Lounge Image */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="relative mt-8 overflow-hidden rounded-3xl border border-white/12 bg-[#1B0D36] shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/images/hero-lounge.jpg"
                  alt="Random Games — Насанд хүрэгчдийн ширээний тоглоомын орой"
                  className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110822]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF8800]">
                      Random Games Club
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-white sm:text-xl">
                      Дэлгэцгүй орой · Жинхэнэ эмоци
                    </p>
                  </div>
                  <div className="flex items-center gap-4 rounded-xl border border-white/15 bg-[#110822]/75 px-4 py-2 text-white backdrop-blur-md">
                    <div className="text-center">
                      <p className="font-display text-sm font-bold text-[#FF8800]">10k–45k₮</p>
                      <p className="text-[10px] text-[#B6A9CE]">Үнийн муж</p>
                    </div>
                    <div className="h-6 w-px bg-white/15" />
                    <div className="text-center">
                      <p className="font-display text-sm font-bold text-white">24–48ц</p>
                      <p className="text-[10px] text-[#B6A9CE]">УБ хүргэлт</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive "ШОО ХАЯЖ СОНГО!" Random Game Picker */}
          {activeProduct && (
            <div id="dice-picker" className="lg:col-span-5">
              <div className="dice-grid-bg relative overflow-hidden rounded-3xl border border-[#FF8800]/30 bg-[#1B0D36] p-5 shadow-2xl sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF8800]">
                      Random Selector
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-white">
                      Юу тоглохоо мэдэхгүй байна уу?
                    </h2>
                  </div>
                  <motion.button
                    type="button"
                    onClick={rollDice}
                    animate={rolling ? { rotate: [0, 90, 180, 270, 360] } : { rotate: 0 }}
                    transition={{ duration: 0.45, repeat: rolling ? Infinity : 0 }}
                    aria-label="Шоо хаях"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF8800] text-[#110822] shadow-lg shadow-[#FF8800]/30 hover:bg-[#FF9D2E]"
                  >
                    <Dices className="h-6 w-6" />
                  </motion.button>
                </div>

                {/* Mood Filter Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {[
                    { key: "all", label: "Бүгд" },
                    { key: "couples", label: "Хосууд" },
                    { key: "friends", label: "Найзууд" },
                    { key: "board", label: "Хөлөгт" },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setMood(tab.key as MoodFilter)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        mood === tab.key
                          ? "bg-[#FF8800] text-[#110822]"
                          : "bg-white/8 text-[#D9CFE8] hover:bg-white/15"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Rolled Game Display */}
                <div className="mt-4 overflow-hidden rounded-2xl border border-white/12 bg-[#110822]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProduct.id}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.22 }}
                    >
                      <Link
                        href={`/products/${activeProduct.slug}`}
                        className="relative block aspect-[4/3.6] overflow-hidden"
                      >
                        <img
                          src={activeProduct.images[0]}
                          alt={activeProduct.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-lg bg-[#110822]/85 px-2.5 py-1 text-[11px] font-bold text-[#FF8800] backdrop-blur-sm">
                          🎲 Шоо: {dicePip} · {activeProduct.categoryName}
                        </span>
                      </Link>
                    </motion.div>
                  </AnimatePresence>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${activeProduct.slug}`}
                          className="font-display text-lg font-bold text-white hover:text-[#FF8800]"
                        >
                          {activeProduct.name}
                        </Link>
                        <div className="mt-1 flex items-center gap-3 text-xs text-[#B6A9CE]">
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-[#FF8800]" />
                            {activeProduct.playersLabel}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#9F6BFF]" />
                            {activeProduct.durationLabel}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-xl bg-[#FF8800] px-3 py-1.5 font-display text-sm font-extrabold text-[#110822]">
                        {formatMnt(getEffectivePrice(activeProduct))}
                      </span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#B6A9CE]">
                      {activeProduct.shortDescription}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={rollDice}
                        disabled={rolling}
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#FF8800]/50 bg-[#FF8800]/12 py-2.5 text-xs font-bold text-[#FF8800] hover:bg-[#FF8800] hover:text-[#110822] transition-colors"
                      >
                        <Dices className="h-4 w-4" />
                        <span>{rolling ? "Эргэлдэж байна..." : "Дахин шоо хаях"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(activeProduct, 1)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#FF8800] py-2.5 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E]"
                      >
                        <ShoppingBag className="h-4 w-4" />
                        <span>Сагсанд нэмэх</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
