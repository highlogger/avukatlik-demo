"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BLOG_POSTS, SITE_CONFIG } from "@/lib/constants";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0, 1] as const },
};

const allPosts = [
  ...BLOG_POSTS,
  { id: "4", title: "Kira Artış Oranları ve Tahliye Davalarında Güncel Durum", slug: "kira-artis-tahliye-davalari-2026", excerpt: "2026 yılı kira artış oranları ve tahliye davaları hakkında kapsamlı rehber.", author: "Av. Mehmet Kaya", category: "Gayrimenkul Hukuku", date: "2026-05-20", readTime: "11 dk", image: "" },
  { id: "5", title: "İş Kazası Tazminat Davaları: Haklarınız ve Başvuru Süreci", slug: "is-kazasi-tazminat-davalari-2026", excerpt: "İş kazası sonucu maddi ve manevi tazminat haklarınız hakkında bilinmesi gerekenler.", author: "Av. Zeynep Öztürk", category: "İş Hukuku", date: "2026-05-15", readTime: "9 dk", image: "" },
  { id: "6", title: "Ceza Davalarında Tutuklama ve Adli Kontrol Tedbirleri", slug: "tutuklama-adli-kontrol-tedbirleri", excerpt: "Ceza yargılamasında tutuklama kararı, itiraz ve adli kontrol tedbirleri.", author: "Av. Ahmet Yılmaz", category: "Ceza Hukuku", date: "2026-05-08", readTime: "13 dk", image: "" },
];

export default function BlogPage() {
  return (
    <>
      <section className="relative bg-dark-950 pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-950" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-400/[0.02] rounded-full blur-[150px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="container-premium relative text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">Bilgi Merkezi</motion.p>
          <motion.h1 {...fadeIn} transition={{ delay: 0.1 }} className="heading-display text-4xl sm:text-5xl lg:text-7xl text-white mb-6">Blog & Makaleler</motion.h1>
          <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto text-stone-400 text-lg">Uzman avukatlarımız tarafından kaleme alınan hukuki makaleler ve güncel yasal düzenlemeler.</motion.p>
        </div>
      </section>

      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPosts.map((post, i) => (
              <motion.div key={post.id} {...fadeIn} transition={{ delay: i * 0.06 }}>
                <Link href={`/blog/${post.slug}`} className="group glass-card glass-card-hover block overflow-hidden" data-cursor-hover>
                  <div className="aspect-[16/9] bg-dark-800 flex items-center justify-center">
                    <span className="text-4xl opacity-20">§</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[10px] font-medium text-gold-400 bg-gold-400/10 px-2.5 py-1 rounded-full">{post.category}</span>
                      <span className="text-[11px] text-stone-600">{new Date(post.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</span>
                    </div>
                    <h3 className="heading-display text-lg text-white mb-3 group-hover:text-gold-400 transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-stone-500 leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs pt-4 border-t border-white/[0.04]">
                      <span className="text-stone-400">{post.author}</span>
                      <span className="text-stone-600">{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
