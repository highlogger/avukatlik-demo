import type { Metadata } from "next";
import { SITE_CONFIG, ABOUT_CONTENT, STATS } from "@/lib/constants";
import { AboutPageClient } from "./client";

export const metadata: Metadata = {
  title: `Hakkımızda | ${SITE_CONFIG.shortName}`,
  description: `${SITE_CONFIG.foundedYear} yılından beri İstanbul'da hukuki danışmanlık hizmetleri sunan ${SITE_CONFIG.shortName} hakkında.`,
};

export default function HakkimizdaPage() {
  return <AboutPageClient />;
}
