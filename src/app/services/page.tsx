"use client";

import { useState } from "react";

import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";

const services = [
  {
    id: "etat-civil",
    title: "Etat Civil",
    description: "Demandez vos actes de naissance, mariage, deces en ligne.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    forms: ["Acte de naissance", "Acte de mariage", "Acte de deces", "Certificat de residence"],
  },
  {
    id: "paiement",
    title: "Paiement des Taxes",
    description: "Payez vos impots locaux et taxes municipales en ligne.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    forms: ["Taxe fonciere", "Taxe d'habitation", "Patente commerciale"],
  },
  {
    id: "rendez-vous",
    title: "Prise de Rendez-vous",
    description: "Reservez un creneau pour vos demarches en mairie.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    forms: ["Rendez-vous etat civil", "Rendez-vous urbanisme", "Rendez-vous service social"],
  },
  {
    id: "urbanisme",
    title: "Urbanisme",
    description: "Permis de construire, autorisations et declarations.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    forms: ["Permis de construire", "Declaration prealable", "Certificat d'urbanisme"],
  },
];

type FormModalProps = {
  serviceName: string;
  formName: string;
  onClose: () => void;
};

function FormModal({ serviceName, formName, onClose }: FormModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-xl max-w-md w-full p-8 text-center" onClick={(e) => e.stopPropagation()}>
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-[#0B6623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Demande envoyee !</h3>
          <p className="text-gray-600 mb-6">
            Votre demande de {formName.toLowerCase()} a ete enregistree avec succes.
            Vous recevrez une confirmation par email.
          </p>
          <button onClick={onClose} className="px-6 py-2 bg-[#0B6623] text-white rounded-lg hover:bg-green-800 transition-colors">
            Fermer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#0B6623] font-medium">{serviceName}</p>
              <h3 className="text-xl font-bold text-gray-900">{formName}</h3>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
              <input
                type="text"
                required
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prenom</label>
              <input
                type="text"
                required
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
            <input
              type="tel"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
            <input
              type="text"
              value={formData.adresse}
              onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Details supplementaires</label>
            <textarea
              rows={3}
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              Annuler
            </button>
            <button type="submit" className="flex-1 px-4 py-2.5 bg-[#0B6623] text-white rounded-lg hover:bg-green-800 transition-colors font-medium">
              Soumettre
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Mock payment component
function PaymentModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<"form" | "processing" | "success">("form");
  const [amount, setAmount] = useState("");

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");
    setTimeout(() => setStep("success"), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
        {step === "form" && (
          <>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Paiement en ligne</h3>
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type de taxe</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none">
                  <option>Taxe fonciere</option>
                  <option>Taxe d&apos;habitation</option>
                  <option>Patente commerciale</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reference</label>
                <input type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none" placeholder="N° de reference" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Montant (FCFA)</label>
                <input type="number" required value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none" placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mode de paiement</label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-[#0B6623] transition-colors">
                    <input type="radio" name="payment" defaultChecked className="text-[#0B6623]" />
                    <span className="text-sm">Mobile Money</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-[#0B6623] transition-colors">
                    <input type="radio" name="payment" className="text-[#0B6623]" />
                    <span className="text-sm">Carte bancaire</span>
                  </label>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">Annuler</button>
                <button type="submit" className="flex-1 px-4 py-2.5 bg-[#0B6623] text-white rounded-lg hover:bg-green-800 transition-colors font-medium">Payer</button>
              </div>
            </form>
          </>
        )}
        {step === "processing" && (
          <div className="text-center py-8">
            <div className="w-16 h-16 border-4 border-[#0B6623] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Traitement en cours...</p>
          </div>
        )}
        {step === "success" && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#0B6623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Paiement reussi !</h3>
            <p className="text-gray-600 mb-2">Montant: {parseInt(amount || "0").toLocaleString("fr-FR")} FCFA</p>
            <p className="text-sm text-gray-400 mb-6">Un recu a ete envoye a votre adresse email.</p>
            <button onClick={onClose} className="px-6 py-2 bg-[#0B6623] text-white rounded-lg hover:bg-green-800 transition-colors">Fermer</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [activeModal, setActiveModal] = useState<{ service: string; form: string } | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        title="Services en ligne"
        description="Effectuez vos demarches administratives directement en ligne, 24h/24."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {services.map((service) => (
          <Card key={service.id} className="relative">
            <div className="flex items-start gap-4 mb-4" id={service.id}>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#0B6623] shrink-0">
                {service.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
            </div>
            <div className="space-y-2">
              {service.forms.map((form) => (
                <button
                  key={form}
                  onClick={() => {
                    if (service.id === "paiement") {
                      setShowPayment(true);
                    } else {
                      setActiveModal({ service: service.title, form });
                    }
                  }}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-green-50 rounded-lg text-sm text-gray-700 hover:text-[#0B6623] transition-colors flex items-center justify-between group"
                >
                  <span>{form}</span>
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-[#0B6623] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Authentication notice */}
      <Card className="bg-green-50 border-[#0B6623]/20">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-[#0B6623] rounded-lg flex items-center justify-center text-white shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Espace citoyen securise</h3>
            <p className="text-sm text-gray-600 mt-1">
              Creez votre compte citoyen pour suivre vos demandes, recevoir des notifications et acceder a l&apos;historique de vos demarches.
              L&apos;authentification sera disponible prochainement avec integration complete.
            </p>
          </div>
        </div>
      </Card>

      {/* Modals */}
      {activeModal && (
        <FormModal
          serviceName={activeModal.service}
          formName={activeModal.form}
          onClose={() => setActiveModal(null)}
        />
      )}
      {showPayment && <PaymentModal onClose={() => setShowPayment(false)} />}
    </div>
  );
}
