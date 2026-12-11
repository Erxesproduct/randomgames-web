import type { Metadata } from "next";
import { Onest, Unbounded } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://randomgames-web.vercel.app"),
  title: {
    default: "RANDOM GAMES — Хосууд, Найзууд & Насанд Хүрэгчдийн Ширээний Тоглоомын Дэлгүүр",
    template: "%s · RANDOM GAMES Mongolia",
  },
  description:
    "Random Games Mongolia (randomgames.zochil.shop) — Sling Puck, Magnetic Chess, Ring Toss, Hand Football, Jenga, Uno, Twister, Flying Chess, Screaming Chicken. Дэлгэцээ түр хойш тавьж, жинхэнэ тоглоомын оройг эхлүүл!",
  openGraph: {
    title: "RANDOM GAMES — Ширээний & Парти Тоглоомын Дэлгүүр",
    description:
      "Хосууд, найзууд болон үдэшлэгт зориулсан орчин үеийн ширээний тоглоомууд — 10,000₮–45,000₮.",
    images: ["/images/hero-lounge.jpg"],
    locale: "mn_MN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${unbounded.variable} ${onest.variable}`}>
      <body className="min-h-screen bg-[#110822] text-[#F8F5FF] antialiased selection:bg-[#FF8800]/30 selection:text-white">
        <StoreProvider>
          <Header />
          <main className="min-h-[70vh] pb-20 lg:pb-0">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
