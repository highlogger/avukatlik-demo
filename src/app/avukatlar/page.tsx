"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TEAM_MEMBERS, SITE_CONFIG } from "@/lib/constants";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0, 1] as const },
};

export default function AvukatlarPage() {
  return (
    <>
      <section className="relative bg-dark-950 pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-950" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-400/[0.02] rounded-full blur-[150px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="container-premium relative text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">Ekibimiz</motion.p>
          <motion.h1 {...fadeIn} transition={{ delay: 0.1 }} className="heading-display text-4xl sm:text-5xl lg:text-7xl text-white mb-6">Avukat Kadromuz</motion.h1>
          <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto text-stone-400 text-lg">Her biri kendi alanında uzmanlaşmış, deneyimli avukat kadromuzla hukuki sorunlarınıza profesyonel çözümler.</motion.p>
        </div>
      </section>

      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium space-y-20">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              id={member.id}
              {...fadeIn}
              transition={{ delay: index * 0.08 }}
              className={`grid lg:grid-cols-5 gap-10 lg:gap-16 items-start ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
            >
              <div className={`lg:col-span-2 ${index % 2 === 1 ? "lg:col-start-4" : ""}`}>
                <div className="aspect-[3/4] bg-dark-800 rounded-2xl border border-white/[0.03] flex items-end justify-center overflow-hidden">
                  <div className="pb-10 text-center">
                    <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                      <span className="heading-display text-3xl text-gold-400">
                        {member.name.split(" ").slice(1).map(n => n[0]).join("")}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 tracking-widest uppercase">{SITE_CONFIG.shortName}</p>
                  </div>
                </div>
              </div>
              <div className={`lg:col-span-3 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                <p className="text-gold-400 text-xs font-medium tracking-[0.15em] uppercase mb-2">{member.title}</p>
                <h2 className="heading-display text-2xl lg:text-4xl text-white mb-1">{member.name}</h2>
                <p className="text-gold-400/70 text-sm mb-6">{member.specialty}</p>
                <div className="w-12 h-[1px] bg-gold-400/30 mb-6" />
                <p className="text-stone-400 leading-relaxed mb-8">{member.bio}</p>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold text-white tracking-wider uppercase mb-3">Eğitim</h4>
                    <ul className="space-y-2">
                      {member.education.map(e => <li key={e} className="text-xs text-stone-500">{e}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white tracking-wider uppercase mb-3">Üyelikler</h4>
                    <ul className="space-y-2">
                      {member.barMemberships.map(b => <li key={b} className="text-xs text-stone-500">{b}</li>)}
                    </ul>
                  </div>
                </div>
                {member.email && (
                  <a href={`mailto:${member.email}`} className="inline-flex items-center gap-2 mt-8 text-sm text-gold-400 hover:text-gold-300 transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {member.email}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-dark-950 py-20 lg:py-28">
        <div className="container-premium text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">Kariyer</motion.p>
          <motion.h2 {...fadeIn} className="heading-display text-3xl lg:text-5xl text-white mb-6">Ekibimize Katılın</motion.h2>
          <motion.p {...fadeIn} className="text-stone-400 text-lg max-w-xl mx-auto mb-10">Büyüyen ekibimize katılacak, hukuka tutkulu avukatlar arıyoruz.</motion.p>
          <Link href="/iletisim" className="inline-flex items-center px-8 py-4 text-sm font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition-all duration-300 hover:shadow-glow" data-cursor-hover>
            Başvuru Yap
          </Link>
        </div>
      </section>
    </>
  );
}
