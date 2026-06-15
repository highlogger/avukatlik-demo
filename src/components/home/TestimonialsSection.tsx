"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  return (
    <section className="relative bg-dark-950 py-32 lg:py-44 overflow-hidden">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 lg:mb-28"
        >
          <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
            Referanslar
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] max-w-3xl">
            Müvekkillerimiz{""}
            <br />
            <span className="text-gold">Anlatıyor</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass-card p-8 lg:p-10 flex flex-col"
            >
              {/* Quotation mark */}
              <span className="text-6xl heading-display text-gold-400/30 leading-none mb-4">
                &ldquo;
              </span>

              <p className="text-stone-300 leading-relaxed text-sm lg:text-base flex-1 mb-8">
                {t.quote}
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.04]">
                <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400 heading-display text-sm">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-stone-500">{t.title}, {t.company}</div>
                </div>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
