"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { usePathname } from "next/navigation";
import Footer from "./components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import SearchAnime from "./components/SearchAnime";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith("/auth");

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased 
        min-h-screen flex flex-col bg-white dark:bg-[#0a0a0a] transition-colors duration-300`}
      >
        {!isAuthPage && <Navbar />}

        <main className="flex-grow">

          {/* AnimatePresence mendeteksi perubahan key (pathname) untuk menjalankan animasi */}
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              // Muncul dari kanan (x: 20) dengan transparansi 0
              initial={{ opacity: 0, x: 20, filter: "blur(5px)" }}
              // Berjalan ke posisi tengah (x: 0)
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              // Keluar ke arah kiri (x: -20)
              exit={{ opacity: 0, x: -20, filter: "blur(5px)" }}
              transition={{
                duration: 0.5,
                // Menggunakan Spring untuk feel yang lebih organik/kenyal
                // Atau gunakan cubic-bezier [0.4, 0, 0.2, 1] untuk transisi standar material design
                ease: [0.33, 1, 0.68, 1]
              }}
            >

              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {!isAuthPage && <Footer />}
      </body>
    </html>
  );
}