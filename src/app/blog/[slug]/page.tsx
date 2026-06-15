"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { BLOG_POSTS, SITE_CONFIG } from "@/lib/constants";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative bg-dark-950 pt-32 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-950" />
        <div className="container-premium relative">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-300 transition-colors mb-8">
            ← Tüm Makaleler
          </Link>
          <div className="max-w-3xl">
            <span className="inline-block text-[10px] font-medium text-gold-400 bg-gold-400/10 px-3 py-1.5 rounded-full mb-6">{post.category}</span>
            <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-stone-500">
              <span>{post.author}</span>
              <span className="text-stone-700">•</span>
              <span>{new Date(post.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</span>
              <span className="text-stone-700">•</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark-900 py-16 lg:py-24">
        <div className="container-premium max-w-3xl">
          <div className="aspect-video bg-dark-800 rounded-2xl border border-white/[0.03] flex items-center justify-center mb-12">
            <span className="text-6xl opacity-20">§</span>
          </div>
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-stone-400 leading-relaxed mb-8">{post.excerpt}</p>
            <p className="text-stone-400 leading-relaxed">Bu makale {post.author} tarafından bilgilendirme amacıyla hazırlanmıştır. Detaylı danışmanlık için büromuzla iletişime geçebilirsiniz.</p>
          </div>
          <div className="mt-16 pt-8 border-t border-white/[0.04]">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 transition-colors">← Tüm Makalelere Dön</Link>
          </div>
        </div>
      </section>
    </>
  );
}
