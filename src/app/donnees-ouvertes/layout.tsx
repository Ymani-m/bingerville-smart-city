import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donnees ouvertes",
  description: "Accedez aux donnees publiques et indicateurs de transparence de la commune de Bingerville.",
};

export default function DonneesOuvertesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
