import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projets de la ville",
  description: "Suivez l'avancement des projets d'infrastructure et d'amenagement de Bingerville.",
};

export default function ProjetsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
