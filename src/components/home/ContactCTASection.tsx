"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactCTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={ref} className="relative bg-dark-950 py-32 lg:py-44 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/[0.015] rounded-full blur-[150px] pointer-events-none" />

      <div className="container-premium relative">
        <div className="glass-card p-10 lg:p-20 relative overflow-hidden">
          {/* Inner glow */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gold-400/[0.03] rounded-full blur-[80px] pointer-events-none" />

          <div className="relative max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
                Harekete Geçin
              </p>
              <h2 className="heading-display text-3xl sm:text-4xl lg:text-6xl text-white leading-[1.08] mb-6">
                Hukuki Desteğe mi{""}
                <br />
                <span className="text-gold">İhtiyacınız Var?</span>
              </h2>
              <p className="text-stone-400 text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                Hukuki sorununuzu bize iletin. Uzman ekibimiz en kısa sürede
                size dönüş yaparak en etkin çözüm yolunu paylaşsın.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/iletisim"
                  className="inline-flex items-center px-8 py-4 text-sm font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition-all duration-300 hover:shadow-glow group"
                  data-cursor-hover
                >
                  Ücretsiz Ön Görüşme
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center px-8 py-4 text-sm font-medium text-stone-300 border border-white/10 hover:border-gold-400/40 rounded-xl transition-all duration-300"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
