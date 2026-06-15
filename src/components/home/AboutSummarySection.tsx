import Link from "next/link";
import { HiOutlineArrowRight, HiOutlineBriefcase, HiOutlineHeart, HiOutlineLightBulb, HiOutlineGlobe } from "react-icons/hi";
import { SITE_CONFIG, ABOUT_CONTENT } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const valueIcons: Record<number, React.ReactNode> = {
  0: <HiOutlineBriefcase className="w-6 h-6" />,
  1: <HiOutlineHeart className="w-6 h-6" />,
  2: <HiOutlineLightBulb className="w-6 h-6" />,
  3: <HiOutlineGlobe className="w-6 h-6" />,
};

export default function AboutSummarySection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-corporate">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Content */}
          <div>
            <SectionHeading
              overline="Hakkımızda"
              title="25 Yılı Aşkın Deneyimle Hukuki Çözüm Ortağınız"
              description={`${SITE_CONFIG.foundedYear} yılında kurulan büromuz, kurumsal ve bireysel müvekkillerine en yüksek standartlarda hukuki hizmet sunmaktadır.`}
              align="left"
            />
            <p className="text-neutral-600 leading-relaxed mt-6">
              {ABOUT_CONTENT.story.split("\n\n")[0]}
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {ABOUT_CONTENT.values.map((value, index) => (
                <div key={value.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-accent-50 text-accent-500 shrink-0">
                    {valueIcons[index]}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-primary-800">
                      {value.title}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-0.5 hidden sm:block">
                      {value.description.slice(0, 60)}...
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/hakkimizda" variant="secondary" size="md">
                Daha Fazla Bilgi
                <HiOutlineArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right — Visual */}
          <div className="relative">
            {/* Main image placeholder */}
            <div className="aspect-[4/5] bg-neutral-100 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-800/10 to-primary-800/30 flex items-center justify-center">
                <div className="text-center px-6">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-100 flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      className="w-10 h-10 text-accent-500"
                    >
                      <path d="M12 2 L12 22 M6 8 L12 2 L18 8 M6 8 L6 22 M18 8 L18 22" />
                      <circle cx="12" cy="14" r="2" fill="currentColor" />
                    </svg>
                  </div>
                  <h3 className="heading-serif text-2xl text-primary-800 mb-2">
                    {SITE_CONFIG.shortName}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {SITE_CONFIG.foundedYear}&apos;den beri
                  </p>
                </div>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-primary-800 text-white rounded-xl p-5 shadow-elevated">
              <div className="text-3xl font-bold text-accent-400">
                {SITE_CONFIG.foundedYear}
              </div>
              <div className="text-xs text-neutral-400 mt-1">Kuruluş Yılı</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
