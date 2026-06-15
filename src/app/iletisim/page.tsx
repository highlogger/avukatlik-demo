"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0, 1] as const },
};

export default function IletisimPage() {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", subject: "", message: "", consent: false });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
    setForm(prev => ({ ...prev, [name]: checked !== undefined ? checked : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm({ fullName: "", email: "", phone: "", subject: "", message: "", consent: false });
    }, 1500);
  };

  return (
    <>
      <section className="relative bg-dark-950 pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-950" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-400/[0.02] rounded-full blur-[150px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="container-premium relative text-center">
          <motion.p {...fadeIn} className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">Bizimle İletişime Geçin</motion.p>
          <motion.h1 {...fadeIn} transition={{ delay: 0.1 }} className="heading-display text-4xl sm:text-5xl lg:text-7xl text-white mb-6">İletişim</motion.h1>
          <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto text-stone-400 text-lg">Hukuki sorununuz hakkında ön görüşme talebinde bulunun. Uzman ekibimiz en kısa sürede dönüş yapsın.</motion.p>
        </div>
      </section>

      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium">
          <div className="grid lg:grid-cols-3 gap-12">
            <div>
              <h2 className="heading-display text-2xl text-white mb-8">Bize Ulaşın</h2>
              <div className="space-y-6 text-sm">
                {[
                  { label: "Telefon", value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phoneRaw}` },
                  { label: "E-posta", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
                  { label: "Adres", value: SITE_CONFIG.address, href: SITE_CONFIG.googleMapsUrl },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-gold-400 text-xs font-semibold tracking-wider uppercase w-20 shrink-0 mt-1">{item.label}</span>
                    <a href={item.href} target={item.label === "Adres" ? "_blank" : undefined} rel={item.label === "Adres" ? "noopener noreferrer" : undefined} className="text-stone-400 hover:text-stone-200 transition-colors">
                      {item.value}
                    </a>
                  </div>
                ))}
                <div className="flex items-start gap-4">
                  <span className="text-gold-400 text-xs font-semibold tracking-wider uppercase w-20 shrink-0 mt-1">Saatler</span>
                  <span className="text-stone-500 text-xs">Pzt–Cum: {SITE_CONFIG.workingHours.weekdays}<br />Cmt: {SITE_CONFIG.workingHours.saturday}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="glass-card p-8 lg:p-10">
                <h2 className="heading-display text-2xl text-white mb-8">Danışmanlık Talep Formu</h2>
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-2xl">✓</div>
                    <h3 className="heading-display text-xl text-white mb-2">Talebiniz Alındı</h3>
                    <p className="text-stone-500 text-sm mb-6">En kısa sürede dönüş yapacağız.</p>
                    <button onClick={() => setSubmitted(false)} className="text-sm text-gold-400 hover:text-gold-300">Yeni Talep</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      {[{ id: "fullName", label: "Ad Soyad", type: "text", placeholder: "Adınız soyadınız" }, { id: "email", label: "E-posta", type: "email", placeholder: "ornek@email.com" }].map(f => (
                        <div key={f.id}>
                          <label htmlFor={f.id} className="block text-xs font-medium text-stone-400 mb-2">{f.label} <span className="text-gold-400">*</span></label>
                          <input type={f.type} id={f.id} name={f.id} required value={(form as any)[f.id]} onChange={handleChange} placeholder={f.placeholder}
                            className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/[0.06] text-sm text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-gold-400/40 focus:ring-1 focus:ring-gold-400/20 transition-all" />
                        </div>
                      ))}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className="block text-xs font-medium text-stone-400 mb-2">Telefon</label>
                        <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="05XX XXX XX XX"
                          className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/[0.06] text-sm text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-gold-400/40 transition-all" />
                      </div>
                      <div>
                        <label htmlFor="subject" className="block text-xs font-medium text-stone-400 mb-2">Konu <span className="text-gold-400">*</span></label>
                        <select id="subject" name="subject" required value={form.subject} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/[0.06] text-sm text-stone-200 focus:outline-none focus:border-gold-400/40 transition-all appearance-none">
                          <option value="">Seçiniz</option>
                          {["Ceza Hukuku", "Aile Hukuku", "İş Hukuku", "Gayrimenkul Hukuku", "Ticaret Hukuku", "İdare Hukuku", "Diğer"].map(s => <option key={s} value={s.toLowerCase()}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-xs font-medium text-stone-400 mb-2">Mesajınız <span className="text-gold-400">*</span></label>
                      <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Hukuki sorununuzu kısaca açıklayın..."
                        className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/[0.06] text-sm text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-gold-400/40 transition-all resize-none" />
                    </div>
                    <div className="flex items-start gap-3">
                      <input type="checkbox" id="consent" name="consent" required checked={form.consent} onChange={handleChange} className="mt-1 w-4 h-4 rounded border-stone-600 bg-dark-800 text-gold-400 focus:ring-gold-400/30" />
                      <label htmlFor="consent" className="text-xs text-stone-500 leading-relaxed">
                        <span className="text-gold-400">*</span> <Link href="/kvkk" className="text-gold-400 hover:text-gold-300 underline underline-offset-2">KVKK Aydınlatma Metni</Link> kapsamında kişisel verilerimin işlenmesine açık rıza gösteriyorum.
                      </label>
                    </div>
                    <button type="submit" disabled={submitting}
                      className="inline-flex items-center px-8 py-4 text-sm font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition-all duration-300 hover:shadow-glow disabled:opacity-50">
                      {submitting ? "Gönderiliyor..." : "Gönder"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
