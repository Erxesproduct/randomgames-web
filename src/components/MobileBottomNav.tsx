"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Dices, Heart, Home, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();

  const items = [
    { href: "/", label: "Нүүр", icon: Home },
    { href: "/shop", label: "Тоглоом", icon: Dices },
    { href: "/journal", label: "Нийтлэл", icon: BookOpen },
    { href: "/wishlist", label: "Хадгалсан", icon: Heart, badge: wishlist.length },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#110822]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 py-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-medium ${
                active ? "text-[#FF8800]" : "text-[#B6A9CE]"
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -right-2 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#F45D48] px-1 text-[9px] font-bold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold text-[#FF8800]"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#FF8800] px-1 text-[9px] font-bold text-[#110822]">
                {cartCount}
              </span>
            )}
          </div>
          <span>Сагс</span>
        </button>
      </div>
    </nav>
  );
}
