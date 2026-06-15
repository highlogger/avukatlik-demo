import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-dark-950">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
          <span className="heading-display text-3xl text-gold-400">§</span>
        </div>
        <h1 className="heading-display text-7xl lg:text-9xl text-white mb-4">404</h1>
        <p className="text-stone-400 text-lg mb-2">Sayfa bulunamadı.</p>
        <p className="text-stone-600 text-sm mb-8">Bu sayfa kaldırılmış veya hiç var olmamış olabilir.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="inline-flex items-center px-6 py-3 text-sm font-medium text-dark-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition-all duration-300 hover:shadow-glow">Ana Sayfa</Link>
          <Link href="/iletisim" className="inline-flex items-center px-6 py-3 text-sm font-medium text-stone-300 border border-white/10 hover:border-gold-400/40 rounded-xl transition-all">İletişim</Link>
        </div>
      </div>
    </section>
  );
}
