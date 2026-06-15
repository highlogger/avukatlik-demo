"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { PRACTICE_AREAS } from "@/lib/constants";

const areaIcons: Record<string, string> = {
  "ceza-hukuku": "⚖️",
  "aile-hukuku": "🏛️",
  "is-hukuku": "📋",
  "gayrimenkul-hukuku": "🏢",
  "ticaret-hukuku": "📊",
  "idare-hukuku": "🏗️",
};

export default function PracticeAreasSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative bg-dark-900 py-32 lg:py-44 overflow-hidden">
      {/* Background line decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 bottom-0 left-[15%] w-[1px] bg-white/[0.02]" />
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-white/[0.02]" />
        <div className="absolute top-0 bottom-0 right-[15%] w-[1px] bg-white/[0.02]" />
      </div>

      <div className="container-premium relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 lg:mb-28"
        >
          <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
            Uzmanlık Alanları
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.08] max-w-4xl">
            Hukukun{" "}
            <span className="text-gold">Her Alanında</span>
            <br />
            <span className="text-stone-500">Yanınızdayız</span>
          </h2>
        </motion.div>

        {/* Practice areas grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
          {PRACTICE_AREAS.map((area, i) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <Link
                href={`/uzmanlik-alanlari#${area.slug}`}
                className="group block bg-dark-800 p-8 lg:p-10 h-full transition-all duration-500 hover:bg-dark-700 relative overflow-hidden"
                data-cursor-hover
              >
                {/* Hover gradient accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-400/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  <span className="text-3xl mb-5 block">{areaIcons[area.id]}</span>
                  <h3 className="heading-display text-xl lg:text-2xl text-white mb-3 group-hover:text-gold-400 transition-colors duration-300">
                    {area.title}
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed mb-5">
                    {area.description}
                  </p>
                  <span className="inline-flex items-center text-xs font-medium text-gold-400/0 group-hover:text-gold-400 translate-x-[-8px] group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Detaylı Bilgi →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
