"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 inset-x-6 z-[100] flex justify-center pointer-events-none"
        >
          <div className="glass-card p-5 lg:p-6 max-w-xl pointer-events-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <p className="text-xs text-stone-400 leading-relaxed flex-1">
                Bu site, deneyiminizi iyileştirmek için çerezler kullanır.{" "}
                <Link href="/cerez-politikasi" className="text-gold-400 hover:text-gold-300 underline underline-offset-2">
                  Çerez Politikası
                </Link>
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <button onClick={decline} className="text-xs text-stone-500 hover:text-stone-300 transition-colors px-3 py-2">
                  Reddet
                </button>
                <button onClick={accept} className="text-xs font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 px-4 py-2 rounded-lg transition-all">
                  Kabul Et
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
