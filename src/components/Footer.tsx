import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { getCategories, getShopMeta } from "@/lib/catalog";

export function Footer() {
  const shop = getShopMeta();
  const categories = getCategories();

  return (
    <footer className="border-t border-white/10 bg-[#0B0418] text-[#F8F5FF]">
      {/* Brand Accent Stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[#FF8800] via-[#9F6BFF] to-[#28A76B]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-2xl ring-1 ring-[#FF8800]/50">
                <img
                  src="/images/randomgames-logo.png"
                  alt="RANDOM GAMES"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-base font-extrabold text-white">
                  RANDOM <span className="text-[#FF8800]">GAMES</span>
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B6A9CE]">
                  Tabletop &amp; Party Club
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B6A9CE]">
              {shop.taglineMn}. Дэлгэцээс хөндийрч, хосууд, найзууд, хамт олноороо жинхэнэ инээд
              хөөртэй оройг бүтээх орчин үеийн ширээний тоглоомууд.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#FF8800] hover:bg-[#FF8800] hover:text-[#110822] transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span>@randomgames.mn</span>
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#9F6BFF] hover:bg-[#9F6BFF] transition-colors"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8800]">
              Тоглоомын ангилал
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B6A9CE]">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/shop?category=${c.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8800]">
              Тусламж
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B6A9CE]">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Бүх тоглоом
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-white transition-colors">
                  Тоглоомын гарын авлага
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-white transition-colors">
                  Хүргэлт &amp; Төлбөр
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white transition-colors">
                  Захиалга хянах
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Bank */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8800]">
              Холбоо барих
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#B6A9CE]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8800]" />
                <span>{shop.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF8800]" />
                <a href={`tel:${shop.phone}`} className="hover:text-white transition-colors">
                  {shop.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#9F6BFF]" />
                <a href={`mailto:${shop.email}`} className="hover:text-white transition-colors">
                  {shop.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#1B0D36] p-3.5 text-xs text-[#B6A9CE]">
              <p className="font-bold text-white">QPay &amp; Дансны мэдээлэл</p>
              <p className="mt-1">
                {shop.bankTransfer.bankName}:{" "}
                <span className="font-mono text-[#FF8800]">{shop.bankTransfer.accountNumber}</span>
              </p>
              <p className="mt-0.5">{shop.bankTransfer.accountName}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#B6A9CE]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} {shop.fullName}. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>randomgames.zochil.shop · erxes 3.0 e-Commerce Ready</p>
        </div>
      </div>
    </footer>
  );
}
