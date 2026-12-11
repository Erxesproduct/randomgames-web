import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProducts, getCategories } from "@/lib/catalog";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Бүх тоглоом",
  description:
    "Random Games Mongolia — Хосууд, найзууд, том хүмүүс болон хөлөгт тоглоомууд (10,000₮–45,000₮).",
};

export default function ShopPage() {
  const products = getAllProducts();
  const categories = getCategories();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#B6A9CE]">
          Ачаалж байна...
        </div>
      }
    >
      <ShopCatalogClient products={products} categories={categories} />
    </Suspense>
  );
}
