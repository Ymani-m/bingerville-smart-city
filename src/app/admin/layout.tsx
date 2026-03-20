import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tableau de bord administratif",
  description: "Tableau de bord administratif de la mairie de Bingerville.",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
