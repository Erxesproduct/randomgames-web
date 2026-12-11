"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Dices, Heart, Menu, Phone, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getAllProducts, getEffectivePrice, VIBE_META } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "/", label: "Нүүр" },
  { href: "/shop", label: "Бүх тоглоом" },
  { href: "/#dice-picker", label: "Шоо хаях" },
  { href: "/journal", label: "Нийтлэл" },
  { href: "/delivery", label: "Хүргэлт" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return getAllProducts().slice(0, 5);
    return getAllProducts()
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSearchOpen(false);
    router.push(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
  }

  return (
    <>
      {/* Top Info Strip */}
      <div className="border-b border-white/8 bg-[#0B0418] text-[11px] text-[#B6A9CE] sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 truncate">
            <Dices className="h-3.5 w-3.5 shrink-0 text-[#FF8800]" />
            <span className="truncate">
              Улаанбаатар 24–48 цагт хүргэнэ (7,000₮) · 100,000₮+ ҮНЭГҮЙ хүргэлт
            </span>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <a href="tel:89117595" className="inline-flex items-center gap-1.5 text-white hover:text-[#FF8800] transition-colors">
              <Phone className="h-3.5 w-3.5 text-[#FF8800]" />
              <span>8911-7595</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#110822]/90 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Mobile menu + search */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Цэс нээх"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Хайлт"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white hover:bg-white/10"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Brand Emblem */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl shadow-md shadow-[#FF8800]/20 ring-1 ring-[#FF8800]/40 transition-transform duration-300 group-hover:rotate-6 sm:h-11 sm:w-11">
              <img
                src="/images/randomgames-logo.png"
                alt="RANDOM GAMES logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-extrabold tracking-tight text-white sm:text-base">
                RANDOM <span className="text-[#FF8800]">GAMES</span>
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#B6A9CE]">
                Tabletop &amp; Party Club
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : !link.href.includes("#") && pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#FF8800] text-[#110822] font-semibold"
                      : "text-[#D9CFE8] hover:bg-white/8 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Тоглоом хайх"
              className="hidden h-10 w-10 items-center justify-center rounded-xl text-[#D9CFE8] hover:bg-white/10 hover:text-white lg:flex"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>

            <Link
              href="/account"
              aria-label="Бүртгэл"
              className="hidden h-10 w-10 items-center justify-center rounded-xl text-[#D9CFE8] hover:bg-white/10 hover:text-white sm:flex"
            >
              <User className="h-[19px] w-[19px]" />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Хадгалсан"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#D9CFE8] hover:bg-white/10 hover:text-white"
            >
              <Heart className="h-[19px] w-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F45D48] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Сагс"
              className="flex h-10 items-center gap-2 rounded-xl bg-[#FF8800] px-3.5 text-sm font-bold text-[#110822] shadow-lg shadow-[#FF8800]/25 transition-all hover:bg-[#FF9D2E] sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Сагс</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-lg bg-[#110822] px-1.5 text-[11px] font-bold text-[#FF8800]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#1B0D36] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 border-b border-white/10 px-5 py-4"
            >
              <Search className="h-5 w-5 text-[#FF8800]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Sling Puck, Magnetic Chess, Ring Toss, Jenga, Uno..."
                className="w-full bg-transparent text-base text-white placeholder:text-[#B6A9CE]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#B6A9CE] hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-5 space-y-2.5">
              {searchResults.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/8 bg-[#241247] p-2.5 hover:border-[#FF8800]/60 transition-colors"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{p.name}</p>
                    <p className="text-xs text-[#B6A9CE]">
                      {p.playersLabel} · {p.categoryName}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#FF8800] px-2.5 py-1 text-xs font-bold text-[#110822]">
                    {formatMnt(getEffectivePrice(p))}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-[82%] max-w-xs flex-col border-r border-white/10 bg-[#1B0D36] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <span className="font-display text-sm font-extrabold text-white">
                RANDOM <span className="text-[#FF8800]">GAMES</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <div className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Захиалга шалгах
                </Link>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B6A9CE]">
                  Тоглоомын төрөл
                </p>
                <div className="space-y-1">
                  {VIBE_META.map((v) => (
                    <Link
                      key={v.key}
                      href={`/shop?category=${v.categoryId}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#D9CFE8] hover:bg-white/8"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: v.accentHex }}
                      />
                      <span>{v.titleMn}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 bg-[#110822] p-4 text-xs text-[#B6A9CE]">
              <p className="font-semibold text-white">УБ хот, Хан-Уул дүүрэг</p>
              <p className="mt-1">Утас: 8911-7595 · Хүргэлт 24–48 цаг</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
