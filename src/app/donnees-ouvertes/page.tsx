"use client";

import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import { mockOpenData, mockDashboardStats } from "@/data/mock";
import { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function ProjectStatusChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new ChartJS(canvasRef.current, {
      type: "bar",
      data: {
        labels: mockDashboardStats.projectsByStatus.map((d) => d.status),
        datasets: [
          {
            label: "Projets",
            data: mockDashboardStats.projectsByStatus.map((d) => d.count),
            backgroundColor: [
              "rgba(59, 130, 246, 0.7)",
              "rgba(245, 158, 11, 0.7)",
              "rgba(11, 102, 35, 0.7)",
            ],
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.05)" } },
          x: { grid: { display: false } },
        },
      },
    });

    return () => { chartRef.current?.destroy(); };
  }, []);

  return <canvas ref={canvasRef} />;
}

function BudgetChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    const budgetData = [
      { sector: "Education", amount: 1200 },
      { sector: "Sante", amount: 900 },
      { sector: "Infrastructure", amount: 1500 },
      { sector: "Environnement", amount: 600 },
      { sector: "Culture", amount: 300 },
      { sector: "Securite", amount: 400 },
    ];

    chartRef.current = new ChartJS(canvasRef.current, {
      type: "bar",
      data: {
        labels: budgetData.map((d) => d.sector),
        datasets: [
          {
            label: "Budget (M FCFA)",
            data: budgetData.map((d) => d.amount),
            backgroundColor: "rgba(11, 102, 35, 0.7)",
            borderRadius: 6,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.05)" } },
          y: { grid: { display: false } },
        },
      },
    });

    return () => { chartRef.current?.destroy(); };
  }, []);

  return <canvas ref={canvasRef} />;
}

export default function OpenDataPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        title="Donnees ouvertes"
        description="Transparence et acces aux donnees publiques de la commune de Bingerville."
      />

      {/* Key metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {mockOpenData.slice(0, 4).map((metric, idx) => (
          <StatCard
            key={idx}
            label={metric.label}
            value={metric.value}
            trend={metric.trend}
            description={metric.description}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            }
          />
        ))}
      </div>

      {/* Additional metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {mockOpenData.slice(4).map((metric, idx) => (
          <Card key={idx} hover>
            <div className="text-center">
              <p className="text-3xl font-bold text-[#0B6623]">{metric.value}</p>
              {metric.unit && <p className="text-xs text-gray-400">{metric.unit}</p>}
              <p className="text-sm font-medium text-gray-900 mt-2">{metric.label}</p>
              <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Projets par statut</h3>
          <div className="h-64">
            <ProjectStatusChart />
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Repartition budgetaire par secteur</h3>
          <div className="h-64">
            <BudgetChart />
          </div>
        </Card>
      </div>

      {/* Data download section */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Telecharger les donnees</h3>
        <p className="text-sm text-gray-600 mb-6">
          Accedez aux jeux de donnees publiques de la commune au format ouvert. Ces donnees sont mises a jour regulierement.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: "Budget municipal 2026", format: "CSV", size: "245 Ko" },
            { name: "Liste des projets", format: "JSON", size: "128 Ko" },
            { name: "Signalements citoyens", format: "CSV", size: "512 Ko" },
            { name: "Donnees demographiques", format: "CSV", size: "89 Ko" },
            { name: "Infrastructures publiques", format: "GeoJSON", size: "1.2 Mo" },
            { name: "Resultats sondages", format: "CSV", size: "56 Ko" },
          ].map((dataset) => (
            <button
              key={dataset.name}
              className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-green-50 rounded-lg transition-colors text-left group"
            >
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200 group-hover:border-[#0B6623] transition-colors">
                <svg className="w-5 h-5 text-gray-400 group-hover:text-[#0B6623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{dataset.name}</p>
                <p className="text-xs text-gray-500">{dataset.format} - {dataset.size}</p>
              </div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
