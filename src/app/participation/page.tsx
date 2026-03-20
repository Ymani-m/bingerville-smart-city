"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import { mockPolls } from "@/data/mock";
import type { Poll } from "@/types";

function PollCard({ poll }: { poll: Poll }) {
  const [voted, setVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);

  const handleVote = () => {
    if (selectedOption) setVoted(true);
  };

  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{poll.question}</h3>
        {poll.active ? (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Actif</span>
        ) : (
          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">Termine</span>
        )}
      </div>

      <div className="space-y-3">
        {poll.options.map((option) => {
          const percentage = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
          const isSelected = selectedOption === option.id;

          return (
            <div key={option.id}>
              {!voted && poll.active ? (
                <button
                  onClick={() => setSelectedOption(option.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-colors ${
                    isSelected
                      ? "border-[#0B6623] bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span className="text-sm font-medium text-gray-900">{option.text}</span>
                </button>
              ) : (
                <div className="relative px-4 py-3 rounded-lg bg-gray-50 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-green-100 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{option.text}</span>
                    <span className="text-sm font-bold text-gray-700">{percentage}%</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!voted && poll.active && (
        <button
          onClick={handleVote}
          disabled={!selectedOption}
          className="mt-4 w-full py-2.5 bg-[#0B6623] text-white rounded-lg hover:bg-green-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Voter
        </button>
      )}

      <p className="mt-3 text-xs text-gray-400 text-right">{totalVotes + (voted ? 1 : 0)} votes</p>
    </Card>
  );
}

function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    name: "",
    email: "",
    category: "general",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ subject: "", message: "", name: "", email: "", category: "general" });
    }, 3000);
  };

  if (submitted) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-[#0B6623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Merci pour votre retour !</h3>
          <p className="text-gray-600">Votre avis est precieux pour ameliorer nos services.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Donnez votre avis</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
            />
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
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Categorie</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
          >
            <option value="general">General</option>
            <option value="services">Services municipaux</option>
            <option value="infrastructure">Infrastructure</option>
            <option value="environnement">Environnement</option>
            <option value="education">Education</option>
            <option value="sante">Sante</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
          <input
            type="text"
            required
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea
            rows={4}
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B6623] focus:border-transparent outline-none resize-none"
            placeholder="Partagez vos idees, suggestions ou remarques..."
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 bg-[#0B6623] text-white rounded-lg hover:bg-green-800 transition-colors font-medium"
        >
          Envoyer
        </button>
      </form>
    </Card>
  );
}

export default function ParticipationPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        title="Participation citoyenne"
        description="Votre avis compte ! Participez aux sondages et partagez vos idees pour ameliorer Bingerville."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Polls */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sondages</h2>
          <div className="space-y-6">
            {mockPolls.map((poll) => (
              <PollCard key={poll.id} poll={poll} />
            ))}
          </div>
        </div>

        {/* Feedback */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Votre avis</h2>
          <FeedbackForm />

          {/* Participation info */}
          <Card className="mt-6 bg-green-50 border-[#0B6623]/20">
            <h3 className="font-semibold text-gray-900 mb-2">Pourquoi participer ?</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#0B6623] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Influencez les decisions de votre commune
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#0B6623] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Ameliorez la qualite des services publics
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#0B6623] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Contribuez a un Bingerville plus intelligent
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
