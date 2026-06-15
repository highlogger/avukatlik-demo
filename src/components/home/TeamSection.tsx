"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { TEAM_MEMBERS } from "@/lib/constants";

export default function TeamSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={ref} className="relative bg-dark-900 py-32 lg:py-44 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container-premium relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 lg:mb-28"
        >
          <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
            Ekibimiz
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] max-w-3xl">
            Uzman Avukatlarla{""}
            <br />
            <span className="text-gold">Güçlü</span>{" "}
            <span className="text-stone-500">Ekip</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {TEAM_MEMBERS.slice(0, 4).map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link
                href={`/avukatlar#${member.id}`}
                className="group block glass-card overflow-hidden"
                data-cursor-hover
              >
                {/* Avatar area */}
                <div className="aspect-[3/4] bg-dark-800 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-800 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center group-hover:bg-gold-400/15 group-hover:border-gold-400/40 transition-all duration-500">
                      <span className="heading-display text-2xl text-gold-400">
                        {member.name.split(" ").slice(1).map(n => n[0]).join("")}
                      </span>
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gold-400/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="p-5 lg:p-6">
                  <h3 className="heading-display text-lg text-white mb-1 group-hover:text-gold-400 transition-colors">
                    {member.name.replace("Av. ", "")}
                  </h3>
                  <p className="text-xs text-gold-400 font-medium mb-1">
                    {member.title}
                  </p>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    {member.specialty}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <Link
            href="/avukatlar"
            className="inline-flex items-center text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors group"
            data-cursor-hover
          >
            Tüm Ekibi Gör
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
