"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import type { CategoryItem, Product } from "@/lib/types";
import { getEffectivePrice } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

interface ShopCatalogClientProps {
  products: Product[];
  categories: CategoryItem[];
}

type SortOption = "featured" | "price-asc" | "price-desc";

export function ShopCatalogClient({ products, categories }: ShopCatalogClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCat = searchParams.get("category") ? Number(searchParams.get("category")) : null;

  const [query, setQuery] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState<number | null>(initialCat);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCat !== null && !p.categoryIds.includes(selectedCat)) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.shortDescription} ${p.difficultyLabel} ${p.playersLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return getEffectivePrice(a) - getEffectivePrice(b);
      if (sortBy === "price-desc") return getEffectivePrice(b) - getEffectivePrice(a);
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [products, query, selectedCat, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF8800]">
          Random Games Catalog · {products.length} тоглоом
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Бүх ширээний тоглоом
        </h1>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B6A9CE]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Sling Puck, Magnetic Chess, Ring Toss, Jenga, Uno..."
              className="w-full rounded-xl border border-white/12 bg-[#110822] py-3 pl-11 pr-10 text-sm text-white placeholder:text-[#B6A9CE]/60 focus:border-[#FF8800] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B6A9CE]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-xl border border-white/12 bg-[#110822] px-4 py-3 text-sm font-medium text-white focus:border-[#FF8800] focus:outline-none"
          >
            <option value="featured">Онцлох тоглоом</option>
            <option value="price-asc">Үнэ: Бага → Их</option>
            <option value="price-desc">Үнэ: Их → Бага</option>
          </select>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat(null)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              selectedCat === null
                ? "bg-[#FF8800] text-[#110822]"
                : "border border-white/12 bg-[#110822] text-[#D9CFE8] hover:border-white/30"
            }`}
          >
            Бүгд ({products.length})
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCat(selectedCat === c.id ? null : c.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                selectedCat === c.id
                  ? "bg-[#FF8800] text-[#110822]"
                  : "border border-white/12 bg-[#110822] text-[#D9CFE8] hover:border-white/30"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#1B0D36] py-16 text-center">
          <p className="font-display text-xl font-bold text-white">Тохирох тоглоом олдсонгүй</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCat(null);
            }}
            className="mt-5 rounded-xl bg-[#FF8800] px-6 py-2.5 text-xs font-bold text-[#110822]"
          >
            Бүх тоглоом харуулах
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
