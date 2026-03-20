"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/services?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-[#0B6623] via-[#0d7a2b] to-[#0a5a1f] text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Bienvenue a{" "}
            <span className="text-green-200">Bingerville</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-green-100 max-w-2xl mx-auto">
            Votre plateforme municipale intelligente. Accedez aux services publics,
            suivez les projets de la ville et participez a la vie citoyenne.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="mt-10 max-w-xl mx-auto">
            <div className="flex rounded-xl overflow-hidden shadow-2xl">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Que recherchez-vous ?"
                  className="w-full pl-12 pr-4 py-4 text-gray-900 text-lg placeholder-gray-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-8 bg-green-800 hover:bg-green-900 text-white font-semibold transition-colors"
              >
                Rechercher
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
