"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/constants";

export default function BlogPreviewSection() {
  return (
    <section className="relative bg-dark-900 py-32 lg:py-44 overflow-hidden">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 lg:mb-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div>
            <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
              Blog & Makaleler
            </p>
            <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08]">
              Güncel{""}
              <span className="text-gold"> Hukuki</span>
              <br />
              <span className="text-stone-500">Yazılar</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors shrink-0 group"
            data-cursor-hover
          >
            Tüm Makaleler →
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group glass-card overflow-hidden block"
                data-cursor-hover
              >
                <div className="aspect-[16/9] bg-dark-800 flex items-center justify-center relative overflow-hidden">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-16 h-16 text-stone-700">
                    <path d="M12 2 L12 22 M6 8 L12 2 L18 8 M6 8 L6 22 M18 8 L18 22" />
                    <circle cx="12" cy="14" r="2" fill="currentColor" />
                  </svg>
                  <div className="absolute inset-0 bg-gold-400/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 lg:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-medium text-gold-400 bg-gold-400/10 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-[11px] text-stone-500">
                      {new Date(post.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </div>
                  <h3 className="heading-display text-lg text-white mb-3 group-hover:text-gold-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-stone-500 leading-relaxed line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs">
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
  );
}
