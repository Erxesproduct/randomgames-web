import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { getArticles } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Тоглоомын гарын авлага & Нийтлэл",
  description:
    "Найзууд болон гэр бүлээрээ цагийг хөгжилтэй өнгөрүүлэх тоглоомын зөвлөгөө — Random Games Mongolia.",
};

export default function JournalPage() {
  const articles = getArticles();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-[#1B0D36] p-7 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF8800]">
          Game Night Journal
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Тоглоомын оройн гарын авлага
        </h1>
        <p className="mt-2 text-sm text-[#B6A9CE]">
          Random Games дэлгүүрийн нийтэлсэн албан ёсны зөвлөгөө, санаанууд.
        </p>
      </div>

      <div className="mt-8 space-y-10">
        {articles.map((article) => (
          <article
            key={article.id}
            id={article.slug}
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#1B0D36]"
          >
            {article.image && (
              <div className="aspect-[16/7.5] w-full overflow-hidden bg-[#110822]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FF8800]">
                <BookOpen className="h-4 w-4" />
                <span>{article.author} · Random Games</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {article.title}
              </h2>
              <div className="mt-5 space-y-4 whitespace-pre-line text-sm leading-relaxed text-[#D9CFE8]">
                {article.body}
              </div>
              <div className="mt-7 border-t border-white/10 pt-5">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF8800] px-5 py-2.5 text-xs font-bold text-[#110822] hover:bg-[#FF9D2E]"
                >
                  <span>Нийтлэлд дурдсан тоглоомуудыг үзэх</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
