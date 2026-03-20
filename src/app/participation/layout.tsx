import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Participation citoyenne",
  description: "Participez aux sondages et partagez vos idees pour ameliorer Bingerville.",
};

export default function ParticipationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
