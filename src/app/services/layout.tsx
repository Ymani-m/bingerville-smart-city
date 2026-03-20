import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services en ligne",
  description: "Effectuez vos demarches administratives en ligne: etat civil, paiement de taxes, prise de rendez-vous.",
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
