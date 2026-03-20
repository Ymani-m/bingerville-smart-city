import Link from "next/link";
import Card from "@/components/ui/Card";

const news = [
  {
    title: "Inauguration du nouveau parc urbain",
    date: "15 Mars 2026",
    excerpt: "Le maire a inaugure le nouveau parc urbain de Bingerville, offrant 12 hectares d'espaces verts aux citoyens.",
    category: "Evenement",
  },
  {
    title: "Campagne de vaccination gratuite",
    date: "10 Mars 2026",
    excerpt: "La mairie organise une campagne de vaccination gratuite dans tous les centres de sante de la commune.",
    category: "Sante",
  },
  {
    title: "Nouveau service en ligne pour l'etat civil",
    date: "5 Mars 2026",
    excerpt: "Les citoyens peuvent desormais demander leurs actes d'etat civil directement en ligne.",
    category: "Services",
  },
];

export default function NewsSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Actualites</h2>
            <p className="mt-1 text-gray-600">Les dernieres nouvelles de Bingerville</p>
          </div>
          <Link href="/participation" className="text-[#0B6623] hover:underline font-medium text-sm">
            Voir tout &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item, idx) => (
            <Card key={idx} hover>
              <span className="inline-block px-2 py-1 bg-green-50 text-[#0B6623] text-xs font-medium rounded mb-3">
                {item.category}
              </span>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{item.excerpt}</p>
              <p className="text-xs text-gray-400">{item.date}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
