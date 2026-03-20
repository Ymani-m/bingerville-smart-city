import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#0B6623] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-white font-bold text-lg">Bingerville</span>
            </div>
            <p className="text-sm text-gray-400">
              Plateforme municipale intelligente de la ville de Bingerville, Cote d&apos;Ivoire.
              Services numeriques, transparence et participation citoyenne.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-white transition-colors">Services en ligne</Link></li>
              <li><Link href="/signaler" className="hover:text-white transition-colors">Signaler un probleme</Link></li>
              <li><Link href="/projets" className="hover:text-white transition-colors">Projets de la ville</Link></li>
              <li><Link href="/participation" className="hover:text-white transition-colors">Participation citoyenne</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-white transition-colors">Etat civil</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Paiement taxes</Link></li>
              <li><Link href="/donnees-ouvertes" className="hover:text-white transition-colors">Donnees ouvertes</Link></li>
              <li><Link href="/carte" className="hover:text-white transition-colors">Carte interactive</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Mairie de Bingerville</li>
              <li>BP 01, Bingerville</li>
              <li>Cote d&apos;Ivoire</li>
              <li>Tel: +225 XX XX XX XX</li>
              <li>Email: contact@bingerville.ci</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Mairie de Bingerville. Tous droits reserves.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Mentions legales</Link>
            <Link href="#" className="hover:text-white transition-colors">Confidentialite</Link>
            <Link href="#" className="hover:text-white transition-colors">Accessibilite</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
