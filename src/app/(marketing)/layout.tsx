import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFAB } from "@/components/layout/WhatsAppFab";

/**
 * Layout for every public marketing page (home, carte, ambiance, a-propos,
 * contact, reserver, mentions-legales, confidentialite).
 *
 * The fixed `Header`, sticky `WhatsAppFAB` and global `Footer` are mounted once
 * here so individual pages stay focused on their own content. A future
 * `(app)/layout.tsx` will host the back-office chrome without affecting public
 * routes (cf. docs/phase-2/hygiene-scalability-audit.md section C.5).
 */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
