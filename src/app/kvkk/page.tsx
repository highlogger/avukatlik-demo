import type { Metadata } from "next";
import { SITE_CONFIG, KVKK_CONTENT } from "@/lib/constants";

export const metadata: Metadata = {
  title: `KVKK Aydınlatma Metni | ${SITE_CONFIG.shortName}`,
  description: "6698 sayılı KVKK kapsamında kişisel verilerinizin işlenmesine ilişkin aydınlatma metni.",
};

export default function KVKKPage() {
  return (
    <>
      <section className="relative bg-dark-950 pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-950" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="container-premium relative text-center">
          <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">Kişisel Verilerin Korunması</p>
          <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-white mb-4">{KVKK_CONTENT.title}</h1>
          <p className="text-sm text-stone-600">Son güncelleme: {KVKK_CONTENT.lastUpdated}</p>
        </div>
      </section>
      <section className="bg-dark-900 py-20 lg:py-28">
        <div className="container-premium max-w-3xl">
          <div className="space-y-12">
            {KVKK_CONTENT.sections.map(section => (
              <div key={section.title}>
                <h2 className="heading-display text-xl text-white mb-4">{section.title}</h2>
                {section.content.split("\n\n").map((p, i) => (
                  <p key={i} className="text-stone-400 leading-relaxed mb-4 text-sm lg:text-base whitespace-pre-line">{p}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
