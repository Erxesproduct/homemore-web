import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { VideoCinemaModal } from "@/components/VideoCinemaModal";
import { ToastBanner } from "@/components/ToastBanner";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://homemore.mn"),
  title: {
    default: "Home&more — Амьдрал илүү хялбар боллоо · Гэр Ахуй & Урлагийн Декор Галерей",
    template: "%s · Home&more Mongolia",
  },
  description:
    "Home&more (homemore.mn) — Нидерландын Kersten B.V. майолика ваар, Данийн Bloomingville шаазан, 129 жилийн түүхт Lodge ширмэн сав, EKO ухаалаг хогийн сав, ORCA аяны хөргүүр. Хүннү Шоппинг Молл F1 давхар.",
  openGraph: {
    title: "Home&more — Амьдрал илүү хялбар боллоо",
    description:
      "Европ майолика декор, Скандинав хоолны хэрэгсэл, Lodge ширмэн урлал & Орчин үеийн гэр ахуйн галерей — Хүннү Молл F1.",
    images: ["/images/hero-gallery.jpg"],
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
    <html lang="mn" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-[#FAF6EF] text-[#19142B] antialiased selection:bg-[#E86F2D]/20 selection:text-[#2B1C5A]">
        <StoreProvider>
          <Header />
          <main className="min-h-[70vh] pb-20 lg:pb-0">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <VideoCinemaModal />
          <ToastBanner />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
