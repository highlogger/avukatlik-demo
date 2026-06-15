"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { SITE_CONFIG, ABOUT_CONTENT } from "@/lib/constants";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="relative bg-dark-950 py-32 lg:py-44 overflow-hidden">
      <div className="container-premium">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-dark-800 border border-white/[0.04]">
              {/* Decorative layered elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-dark-700 to-dark-900" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  style={{ y: imageY }}
                  className="text-center"
                >
                  <div className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center backdrop-blur-sm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      className="w-12 h-12 text-gold-400"
                    >
                      <path d="M12 2 L12 22 M6 8 L12 2 L18 8 M6 8 L6 22 M18 8 L18 22" />
                      <circle cx="12" cy="14" r="2" fill="currentColor" />
                    </svg>
                  </div>
                  <h3 className="heading-display text-3xl text-white mb-2">
                    {SITE_CONFIG.shortName}
                  </h3>
                  <p className="text-stone-500 text-sm tracking-wide">
                    {SITE_CONFIG.foundedYear}&apos;den beri
                  </p>
                </motion.div>
              </div>

              {/* Floating stat */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-6 right-6 glass-card px-5 py-4"
              >
                <div className="text-3xl heading-display text-gold-400">
                  {new Date().getFullYear() - SITE_CONFIG.foundedYear}+
                </div>
                <div className="text-[11px] text-stone-400 tracking-wide mt-1">
                  Yıllık Deneyim
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
                Hakkımızda
              </p>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] mb-8">
                Çeyrek Asrı Aşkın{""}
                <br />
                <span className="text-gold">Adanmışlık</span>
              </h2>
              <p className="text-stone-400 leading-relaxed text-base mb-8">
                {ABOUT_CONTENT.story.split("\n\n")[0]}
              </p>

              {/* Values */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {ABOUT_CONTENT.values.map((v, i) => (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]"
                  >
                    <span className="text-gold-400 text-lg mt-0.5">
                      {["○", "◇", "□", "△"][i]}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">
                        {v.title}
                      </h4>
                      <p className="text-xs text-stone-500 leading-relaxed">
                        {v.description.slice(0, 55)}...
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link
                href="/hakkimizda"
                className="inline-flex items-center text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors group"
                data-cursor-hover
              >
                Daha Fazla Bilgi
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
