"use client";

import { useEffect, useRef } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import Badge from "@/components/ui/Badge";
import { mockDashboardStats, mockReports, mockProjects } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function ReportsChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new ChartJS(canvasRef.current, {
      type: "bar",
      data: {
        labels: mockDashboardStats.monthlyReports.map((d) => d.month),
        datasets: [
          {
            label: "Signalements",
            data: mockDashboardStats.monthlyReports.map((d) => d.count),
            backgroundColor: "rgba(11, 102, 35, 0.7)",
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

function RevenueChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new ChartJS(canvasRef.current, {
      type: "line",
      data: {
        labels: mockDashboardStats.monthlyRevenue.map((d) => d.month),
        datasets: [
          {
            label: "Revenus (FCFA)",
            data: mockDashboardStats.monthlyRevenue.map((d) => d.amount),
            borderColor: "#0B6623",
            backgroundColor: "rgba(11, 102, 35, 0.1)",
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: "#0B6623",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: "rgba(0,0,0,0.05)" },
            ticks: {
              callback: (value) => {
                const numValue = typeof value === "number" ? value : parseFloat(String(value));
                return (numValue / 1000000).toFixed(0) + "M";
              },
            },
          },
          x: { grid: { display: false } },
        },
      },
    });

    return () => { chartRef.current?.destroy(); };
  }, []);

  return <canvas ref={canvasRef} />;
}

function CategoryChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    const colors = [
      "rgba(11, 102, 35, 0.8)",
      "rgba(76, 175, 80, 0.8)",
      "rgba(139, 195, 74, 0.8)",
      "rgba(205, 220, 57, 0.8)",
      "rgba(255, 193, 7, 0.8)",
      "rgba(255, 152, 0, 0.8)",
    ];

    chartRef.current = new ChartJS(canvasRef.current, {
      type: "doughnut",
      data: {
        labels: mockDashboardStats.reportsByCategory.map((d) => d.category),
        datasets: [
          {
            data: mockDashboardStats.reportsByCategory.map((d) => d.count),
            backgroundColor: colors,
            borderWidth: 2,
            borderColor: "#ffffff",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { padding: 16, usePointStyle: true } },
        },
      },
    });

    return () => { chartRef.current?.destroy(); };
  }, []);

  return <canvas ref={canvasRef} />;
}

export default function AdminDashboard() {
  const stats = mockDashboardStats;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        title="Tableau de bord administratif"
        description="Vue d'ensemble de la gestion municipale de Bingerville."
      />

      {/* Key stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Signalements totaux"
          value={stats.totalReports}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        />
        <StatCard
          label="Resolus"
          value={stats.resolvedReports}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          }
          trend="up"
        />
        <StatCard
          label="Projets actifs"
          value={stats.totalProjects}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
            </svg>
          }
        />
        <StatCard
          label="Revenus fiscaux"
          value={formatCurrency(stats.taxRevenue)}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          trend="up"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Signalements par mois</h3>
          <div className="h-64">
            <ReportsChart />
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenus fiscaux mensuels</h3>
          <div className="h-64">
            <RevenueChart />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Category breakdown */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Signalements par categorie</h3>
          <div className="h-64">
            <CategoryChart />
          </div>
        </Card>

        {/* Recent reports */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Derniers signalements</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-200">
                  <th className="pb-3 font-medium text-gray-500">Titre</th>
                  <th className="pb-3 font-medium text-gray-500">Categorie</th>
                  <th className="pb-3 font-medium text-gray-500">Statut</th>
                  <th className="pb-3 font-medium text-gray-500">Citoyen</th>
                </tr>
              </thead>
              <tbody>
                {mockReports.map((report) => (
                  <tr key={report.id} className="border-b border-gray-50">
                    <td className="py-3 text-gray-900 max-w-xs truncate">{report.title}</td>
                    <td className="py-3 text-gray-600">{report.category}</td>
                    <td className="py-3"><Badge status={report.status} /></td>
                    <td className="py-3 text-gray-600">{report.citizenName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Projects overview */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Projets en cours</h3>
        <div className="space-y-4">
          {mockProjects
            .filter((p) => p.status === "ongoing")
            .map((project) => (
              <div key={project.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 truncate">{project.title}</h4>
                  <p className="text-sm text-gray-500">{project.category}</p>
                </div>
                <div className="w-32">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-500">Avancement</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-[#0B6623] h-2 rounded-full" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-700">{formatCurrency(project.budget)}</span>
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
}
