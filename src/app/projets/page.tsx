"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import { mockProjects } from "@/data/mock";
import { formatCurrency, formatDate } from "@/lib/utils";

type FilterStatus = "all" | "planned" | "ongoing" | "completed";

export default function ProjectsPage() {
  const [filter, setFilter] = useState<FilterStatus>("all");

  const filteredProjects = filter === "all"
    ? mockProjects
    : mockProjects.filter((p) => p.status === filter);

  const filters: { value: FilterStatus; label: string; count: number }[] = [
    { value: "all", label: "Tous", count: mockProjects.length },
    { value: "planned", label: "Planifies", count: mockProjects.filter((p) => p.status === "planned").length },
    { value: "ongoing", label: "En cours", count: mockProjects.filter((p) => p.status === "ongoing").length },
    { value: "completed", label: "Termines", count: mockProjects.filter((p) => p.status === "completed").length },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        title="Projets de la ville"
        description="Suivez l'avancement des projets d'infrastructure et d'amenagement de Bingerville."
      />

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f.value
                ? "bg-[#0B6623] text-white"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* Project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} hover>
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs font-medium text-[#0B6623] bg-green-50 px-2 py-1 rounded">
                {project.category}
              </span>
              <Badge status={project.status} />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.description}</p>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-500">Avancement</span>
                <span className="font-medium text-gray-900">{project.progress}%</span>
              </div>
              <ProgressBar value={project.progress} />
            </div>

            {/* Details */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Budget</span>
                <span className="font-medium">{formatCurrency(project.budget)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Debut</span>
                <span>{formatDate(project.startDate)}</span>
              </div>
              {project.endDate && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Fin prevue</span>
                  <span>{formatDate(project.endDate)}</span>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg">Aucun projet trouve pour ce filtre.</p>
        </div>
      )}
    </div>
  );
}
