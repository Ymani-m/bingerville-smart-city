"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { REPORT_CATEGORY_LABELS } from "@/types";
import type { ReportCategory } from "@/types";
import { mockReports } from "@/data/mock";
import { formatDate } from "@/lib/utils";

export default function ReportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "voirie" as ReportCategory,
    citizenName: "",
    citizenEmail: "",
    address: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset form after a delay
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        title: "",
        description: "",
        category: "voirie",
        citizenName: "",
        citizenEmail: "",
        address: "",
      });
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        title="Signaler un probleme"
        description="Aidez-nous a ameliorer votre cadre de vie en signalant les problemes que vous constatez."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Report Form */}
        <div className="lg:col-span-2">
          <Card>
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-[#0B6623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Signalement envoye !</h3>
                <p className="text-gray-600">Merci pour votre contribution. Nous traiterons votre signalement dans les plus brefs delais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Nouveau signalement</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Votre nom *</label>
                    <input
                      type="text"
                      required
                      value={formData.citizenName}
                      onChange={(e) => setFormData({ ...formData, citizenName: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.citizenEmail}
                      onChange={(e) => setFormData({ ...formData, citizenEmail: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Titre du signalement *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
                    placeholder="Ex: Nid-de-poule avenue de la Republique"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categorie *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ReportCategory })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
                  >
                    {Object.entries(REPORT_CATEGORY_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Localisation *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
                    placeholder="Adresse ou description du lieu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none resize-none"
                    placeholder="Decrivez le probleme en detail..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Photo (optionnel)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0B6623] transition-colors cursor-pointer">
                    <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm text-gray-500">Cliquez pour ajouter une photo</p>
                    <p className="text-xs text-gray-400 mt-1">JPG, PNG (max 5 Mo)</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#0B6623] text-white rounded-lg hover:bg-green-800 transition-colors font-semibold text-lg"
                >
                  Envoyer le signalement
                </button>
              </form>
            )}
          </Card>
        </div>

        {/* Recent Reports Sidebar */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Signalements recents</h3>
          <div className="space-y-4">
            {mockReports.map((report) => (
              <Card key={report.id} hover className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{report.title}</h4>
                  <Badge status={report.status} />
                </div>
                <p className="text-xs text-gray-500 mb-1">{REPORT_CATEGORY_LABELS[report.category]}</p>
                <p className="text-xs text-gray-400">{formatDate(report.createdAt)}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
