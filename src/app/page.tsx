import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Facebook, Instagram, ShieldCheck, Truck, Users } from "lucide-react";
import {
  GAME_NIGHT_BUNDLES,
  getAllProducts,
  getArticles,
  getProductById,
  getShopMeta,
  VIBE_META,
} from "@/lib/catalog";
import { DicePickerHero } from "@/components/DicePickerHero";
import { ProductCard } from "@/components/ProductCard";
import { GameNightBuilder, type HydratedBundle } from "@/components/GameNightBuilder";
import type { Product } from "@/lib/types";

export default function HomePage() {
  const shop = getShopMeta();
  const products = getAllProducts();
  const articles = getArticles();

  const hydratedBundles: HydratedBundle[] = GAME_NIGHT_BUNDLES.map((b) => ({
    ...b,
    products: b.productIds
      .map((id) => getProductById(id))
      .filter((p): p is Product => Boolean(p)),
  }));

  return (
    <div className="bg-[#110822]">
      {/* 1. Moody Tabletop Lounge Hero + Interactive Dice Picker */}
      <DicePickerHero products={products} />

      {/* 2. 4 Grown-Up Category Vibe Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VIBE_META.map((v) => {
            const count = products.filter((p) =>
              v.categoryId ? p.categoryIds.includes(v.categoryId) : p.vibeKey === v.key
            ).length;
            return (
              <Link
                key={v.key}
                href={`/shop?category=${v.categoryId}`}
                className="game-card group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#1B0D36] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#110822]"
                      style={{ backgroundColor: v.accentHex }}
                    >
                      {v.playersMn}
                    </span>
                    <span className="text-xs font-bold text-[#B6A9CE]">{count} тоглоом</span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-white group-hover:text-[#FF8800] transition-colors">
                    {v.titleMn}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B6A9CE]">{v.subtitleMn}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF8800]">
                  <span>Үзэх</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Full Curated Tabletop Collection (All 9 Live Games) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF8800]">
              Tabletop Lineup · Бэлэн байгаа бүх тоглоом
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-4xl">
              Шууд захиалаад <span className="text-[#FF8800]">өнөө орой тогло</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/6 px-5 py-2.5 text-xs font-bold text-white hover:border-[#FF8800] hover:text-[#FF8800]"
          >
            <span>Шүүж хайх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Interactive Game Night Bundle Builder */}
      <GameNightBuilder bundles={hydratedBundles} />

      {/* 5. Real Editorial Journal Articles from randomgames.zochil.shop */}
      {articles.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9F6BFF]">
                Game Night Journal
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-4xl">
                Тоглоомын оройн <span className="text-[#FF8800]">санаа &amp; гарын авлага</span>
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#FF8800] hover:underline"
            >
              <span>Бүх нийтлэл унших</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/journal#${article.slug}`}
                className="game-card group overflow-hidden rounded-3xl border border-white/10 bg-[#1B0D36]"
              >
                {article.image && (
                  <div className="aspect-[16/8.5] w-full overflow-hidden bg-[#241247]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FF8800]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{article.author} · Random Games</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white group-hover:text-[#FF8800] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#B6A9CE]">
                    {article.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-[#FF8800]">
                    <span>Бүрэн унших</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 6. Social Club & Trust Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="grid overflow-hidden rounded-3xl border border-white/12 bg-[#1B0D36] lg:grid-cols-12">
          <div className="relative min-h-[240px] lg:col-span-5">
            <img
              src="/images/tabletop-duel.jpg"
              alt="Random Games Tabletop"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#FF8800]/18 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF8800]">
              Random Games Community
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Шинэ тоглоом, тоглох заавар &amp; захиалга
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B6A9CE]">
              {shop.deliveryPolicy} Улаанбаатар хот дотор <strong>7,000₮</strong> (100,000₮+ үнэгүй),
              орон нутаг руу Драгон төвөөс автобусанд найдвартай ачуулна.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-5 py-3 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E]"
              >
                <Instagram className="h-4 w-4" />
                <span>@randomgames.mn</span>
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white hover:bg-white/12"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook Хуудас</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Service Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#1B0D36] p-5">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8800]" />
            <div>
              <h3 className="text-sm font-bold text-white">24–48 цагийн хүргэлт</h3>
              <p className="mt-1 text-xs text-[#B6A9CE]">
                УБ 7,000₮ (100k+ үнэгүй), орон нутаг руу Драгон төвөөс автобусанд ачуулна.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#1B0D36] p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#28A76B]" />
            <div>
              <h3 className="text-sm font-bold text-white">QPay &amp; eBarimt НӨАТ</h3>
              <p className="mt-1 text-xs text-[#B6A9CE]">
                Бүх банкны QPay апп, Хаан Банк шилжүүлэг болон НӨАТ-ийн баримттай.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#1B0D36] p-5">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#9F6BFF]" />
            <div>
              <h3 className="text-sm font-bold text-white">Хүүхдийн бус — Томчуудад</h3>
              <p className="mt-1 text-xs text-[#B6A9CE]">
                Хосууд, найзууд, оффис ба гэр бүлийн үдшийн шилмэл цуглуулга.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
