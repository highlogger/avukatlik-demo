import Link from "next/link";
import { SITE_CONFIG, PRACTICE_AREAS } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 border-t border-white/[0.03]">
      <div className="container-premium py-20 lg:py-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gold-400/10 border border-gold-400/20 text-gold-400 group-hover:bg-gold-400/15 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-5 h-5">
                  <path d="M12 2 L12 22 M6 8 L12 2 L18 8 M6 8 L6 22 M18 8 L18 22" />
                  <circle cx="12" cy="14" r="2" fill="currentColor" />
                </svg>
              </div>
              <span className="text-lg font-serif font-bold text-white">{SITE_CONFIG.shortName}</span>
            </Link>
            <p className="text-sm text-stone-500 leading-relaxed max-w-sm mb-6">
              {SITE_CONFIG.description}
            </p>
            <p className="text-xs text-stone-600">
              &copy; {year} {SITE_CONFIG.name}
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-xs font-semibold text-white tracking-[0.15em] uppercase mb-6">
              Uzmanlık
            </h4>
            <ul className="space-y-3">
              {PRACTICE_AREAS.slice(0, 6).map(area => (
                <li key={area.id}>
                  <Link href={`/uzmanlik-alanlari#${area.slug}`} className="text-sm text-stone-500 hover:text-stone-300 transition-colors">
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold text-white tracking-[0.15em] uppercase mb-6">
              Bağlantılar
            </h4>
            <ul className="space-y-3">
              <li><Link href="/hakkimizda" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">Hakkımızda</Link></li>
              <li><Link href="/avukatlar" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">Avukatlar</Link></li>
              <li><Link href="/blog" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">Blog</Link></li>
              <li><Link href="/iletisim" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">İletişim</Link></li>
              <li><Link href="/kvkk" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">KVKK</Link></li>
              <li><Link href="/cerez-politikasi" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">Çerez Politikası</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-white tracking-[0.15em] uppercase mb-6">
              İletişim
            </h4>
            <ul className="space-y-4 text-sm text-stone-500">
              <li>{SITE_CONFIG.address}</li>
              <li>
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="hover:text-stone-300 transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-stone-300 transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="text-xs text-stone-600">
                Pzt–Cum: {SITE_CONFIG.workingHours.weekdays}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
