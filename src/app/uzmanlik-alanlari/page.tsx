"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PRACTICE_AREAS, SITE_CONFIG } from "@/lib/constants";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0, 1] as const },
};

const icons: Record<string, string> = {
  "ceza-hukuku": "⚖️",
  "aile-hukuku": "🏛️",
  "is-hukuku": "📋",
  "gayrimenkul-hukuku": "🏢",
  "ticaret-hukuku": "📊",
  "idare-hukuku": "🏗️",
};

export default function UzmanlikAlanlariPage() {
  return (
    <>
      <section className="relative bg-dark-950 pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-950" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-400/[0.02] rounded-full blur-[150px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="container-premium relative text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">Hizmetlerimiz</motion.p>
          <motion.h1 {...fadeIn} transition={{ delay: 0.1 }} className="heading-display text-4xl sm:text-5xl lg:text-7xl text-white mb-6">Uzmanlık Alanları</motion.h1>
          <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto text-stone-400 text-lg">Her biri kendi alanında uzmanlaşmış avukat kadromuzla hukukun farklı disiplinlerinde kapsamlı hizmet sunuyoruz.</motion.p>
        </div>
      </section>

      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium space-y-20">
          {PRACTICE_AREAS.map((area, index) => (
            <motion.div
              key={area.id}
              id={area.slug}
              {...fadeIn}
              transition={{ delay: index * 0.05 }}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
            >
              <div className={`aspect-[4/3] bg-dark-800 rounded-2xl border border-white/[0.03] flex items-center justify-center ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <span className="text-7xl">{icons[area.id]}</span>
              </div>
              <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <span className="text-gold-400/40 heading-display text-7xl lg:text-9xl block mb-4">{`0${index + 1}`.slice(-2)}</span>
                <h2 className="heading-display text-2xl lg:text-4xl text-white mb-4">{area.title}</h2>
                <div className="w-12 h-[1px] bg-gold-400/40 mb-6" />
                <p className="text-stone-400 leading-relaxed mb-8">{area.longDescription}</p>
                <Link href="/iletisim" className="inline-flex items-center text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors group" data-cursor-hover>
                  Bu Konuda Danışmanlık Al
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-dark-950 py-20 lg:py-28">
        <div className="container-premium text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">Size Nasıl Yardımcı Olabiliriz?</motion.p>
          <motion.h2 {...fadeIn} className="heading-display text-3xl lg:text-5xl text-white mb-6">Hukuki Sorununuz İçin Bize Ulaşın</motion.h2>
          <motion.p {...fadeIn} className="text-stone-400 text-lg max-w-xl mx-auto mb-10">Uzman avukatlarımız, hukuki sorununuzu dinleyip size en uygun çözümü sunmak için hazır.</motion.p>
          <Link href="/iletisim" className="inline-flex items-center px-8 py-4 text-sm font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition-all duration-300 hover:shadow-glow" data-cursor-hover>
            Ücretsiz Ön Görüşme
          </Link>
        </div>
      </section>
    </>
  );
}
