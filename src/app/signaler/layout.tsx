import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Signaler un probleme",
  description: "Signalez les problemes de voirie, eclairage, dechets et autres dans votre quartier de Bingerville.",
};

export default function SignalerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
