"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONFIG, NAV_ITEMS } from "@/lib/constants";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
          isScrolled
            ? "bg-dark-950/80 backdrop-blur-2xl border-b border-white/[0.04]"
            : "bg-transparent"
        }`}
      >
        <div className="container-premium flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group z-10">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg bg-gold-400/10 border border-gold-400/30 group-hover:bg-gold-400/15 group-hover:border-gold-400/50 transition-all duration-500" />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                className="w-5 h-5 text-gold-400 relative"
              >
                <path d="M12 2 L12 22 M6 8 L12 2 L18 8 M6 8 L6 22 M18 8 L18 22" />
                <circle cx="12" cy="14" r="1.8" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-base lg:text-lg font-serif font-bold text-white tracking-wide leading-tight">
                {SITE_CONFIG.shortName}
              </span>
              <span className="text-[10px] text-gold-400 tracking-[0.2em] uppercase">
                Hukuk & Danışmanlık
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? "text-gold-400" : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[1.5px] bg-gold-400 rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/iletisim"
            className="hidden lg:inline-flex items-center px-5 py-2.5 text-[13px] font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-lg transition-all duration-300 hover:shadow-glow z-10"
            data-cursor-hover
          >
            Ön Görüşme
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden relative z-10 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menü"
          >
            <motion.span
              animate={isMobileOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
              className="w-5 h-[1.5px] bg-stone-300 block"
            />
            <motion.span
              animate={isMobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-4 h-[1.5px] bg-stone-300 block ml-auto"
            />
            <motion.span
              animate={isMobileOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
              className="w-5 h-[1.5px] bg-stone-300 block"
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-dark-950/95 backdrop-blur-xl"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="text-2xl font-serif text-stone-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  href="/iletisim"
                  onClick={() => setIsMobileOpen(false)}
                  className="inline-flex px-8 py-3 text-sm font-medium text-dark-950 bg-gold-400 rounded-lg"
                >
                  Ön Görüşme
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
