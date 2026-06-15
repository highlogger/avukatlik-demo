"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SITE_CONFIG, ABOUT_CONTENT, STATS } from "@/lib/constants";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0, 1] as const },
};

export function AboutPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-dark-950 pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-950" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-400/[0.02] rounded-full blur-[150px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="container-premium relative text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
            {SITE_CONFIG.foundedYear}&apos;den Beri
          </motion.p>
          <motion.h1 {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.1 }} className="heading-display text-4xl sm:text-5xl lg:text-7xl text-white mb-6">
            Hakkımızda
          </motion.h1>
          <motion.p {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.2 }} className="max-w-2xl mx-auto text-stone-400 text-lg leading-relaxed">
            Adalete olan inancımız ve hukukun üstünlüğüne bağlılığımızla, çeyrek asrı aşkın süredir müvekkillerimizin yanındayız.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium">
          <div className="grid lg:grid-cols-2 gap-6">
            {[
              { icon: "◇", title: "Misyonumuz", text: ABOUT_CONTENT.mission },
              { icon: "○", title: "Vizyonumuz", text: ABOUT_CONTENT.vision },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeIn}
                transition={{ ...fadeIn.transition, delay: i * 0.1 }}
                className="glass-card p-8 lg:p-12"
              >
                <span className="text-gold-400 text-2xl mb-6 block">{item.icon}</span>
                <h2 className="heading-display text-2xl lg:text-3xl text-white mb-4">{item.title}</h2>
                <p className="text-stone-400 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-dark-950 py-20 lg:py-28">
        <div className="container-premium max-w-3xl">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
            Tarihçemiz
          </motion.p>
          <motion.h2 {...fadeIn} className="heading-display text-3xl lg:text-5xl text-white mb-10">
            Geçmişten Geleceğe Adalet
          </motion.h2>
          <div className="space-y-5 text-stone-400 leading-relaxed text-base lg:text-lg">
            {ABOUT_CONTENT.story.split("\n\n").map((p, i) => (
              <motion.p key={i} {...fadeIn} transition={{ ...fadeIn.transition, delay: i * 0.1 }}>{p}</motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeIn}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-8 text-center"
              >
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className="text-3xl lg:text-4xl heading-display text-white mb-2">{stat.value}</div>
                <div className="text-xs text-stone-500 tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-dark-950 py-20 lg:py-28">
        <div className="container-premium">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6 text-center">
            Değerlerimiz
          </motion.p>
          <motion.h2 {...fadeIn} className="heading-display text-3xl lg:text-5xl text-white mb-16 text-center">
            Bizi Biz Yapan İlkeler
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ABOUT_CONTENT.values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeIn}
                transition={{ delay: i * 0.08 }}
                className="glass-card glass-card-hover p-6 lg:p-8"
              >
                <span className="text-gold-400 text-lg mb-4 block">{["◇","○","□","△"][i]}</span>
                <h3 className="heading-display text-lg text-white mb-3">{v.title}</h3>
                <p className="text-xs text-stone-500 leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
            Bize Ulaşın
          </motion.p>
          <motion.h2 {...fadeIn} className="heading-display text-3xl lg:text-5xl text-white mb-6">
            Hukuki Çözüm Ortağınız Olalım
          </motion.h2>
          <motion.p {...fadeIn} className="text-stone-400 text-lg max-w-xl mx-auto mb-10">
            Deneyimli avukat kadromuzla hukuki sorunlarınıza en etkin çözümleri sunmaya hazırız.
          </motion.p>
          <motion.div {...fadeIn}>
            <Link
              href="/iletisim"
              className="inline-flex items-center px-8 py-4 text-sm font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition-all duration-300 hover:shadow-glow"
              data-cursor-hover
            >
              Ücretsiz Danışmanlık
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
