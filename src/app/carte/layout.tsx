import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carte interactive",
  description: "Visualisez les signalements et projets de Bingerville sur une carte interactive.",
};

export default function CarteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
