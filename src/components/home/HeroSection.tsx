"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import CanvasBackground from "@/components/ui/CanvasBackground";
import { SITE_CONFIG, STATS } from "@/lib/constants";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.92]);
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -40]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity, scale }}
      className="relative min-h-screen flex items-center overflow-hidden bg-dark-950"
    >
      {/* Canvas particle system */}
      <div className="absolute inset-0 opacity-60">
        <CanvasBackground />
      </div>

      {/* Subtle radial gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-transparent to-dark-950 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-400/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold-400/[0.015] rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative top line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="container-premium relative py-32 lg:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left — Text */}
          <motion.div style={{ y: textY }} className="max-w-xl">
            {/* Founded year badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] mb-10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              <span className="text-[11px] font-medium text-stone-400 tracking-[0.15em] uppercase">
                {SITE_CONFIG.foundedYear}&apos;den beri
              </span>
            </motion.div>

            {/* Massive heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.1, 0, 1] }}
              className="heading-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.05] mb-8"
            >
              Hakkınızı
              <br />
              <span className="text-gold">Savunmak</span>
              <br />
              <span className="text-stone-400">Bizim İşimiz</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0, 1] }}
              className="text-stone-400 text-base lg:text-lg leading-relaxed mb-10 max-w-md"
            >
              Çeyrek asrı aşkın deneyimimizle, İstanbul&apos;un önde gelen
              bağımsız hukuk bürolarından biri olarak müvekkillerimize en üst
              düzeyde hukuki temsil sunuyoruz.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.1, 0, 1] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/iletisim"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition-all duration-300 hover:shadow-glow group"
                data-cursor-hover
              >
                Ücretsiz Danışmanlık
                <svg
                  className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/uzmanlik-alanlari"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-stone-300 border border-white/10 hover:border-gold-400/40 hover:text-gold-400 rounded-xl transition-all duration-300"
              >
                Uzmanlık Alanları
              </Link>
            </motion.div>
          </motion.div>

          {/* Right — Stats Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0, 1] }}
            style={{ y }}
            className="hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                  className="glass-card p-6 xl:p-8"
                >
                  <div className="text-2xl mb-3">{stat.icon}</div>
                  <div className="text-3xl xl:text-4xl heading-display text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs text-stone-400 tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-6 glass-card p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gold-400/10 border border-gold-400/20">
                <svg className="w-6 h-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-white">İstanbul Barosu</p>
                <p className="text-xs text-stone-500">25+ Yıl • 3.500+ Dava</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-stone-500 tracking-[0.2em] uppercase">Keşfet</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-gold-400/60 to-transparent"
        />
      </motion.div>
    </motion.section>
  );
}
