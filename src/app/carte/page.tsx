"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { mockReports, mockProjects } from "@/data/mock";
import { REPORT_CATEGORY_LABELS } from "@/types";

// Dynamically import the map component to avoid SSR issues with Leaflet
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

type MapFilter = "all" | "reports" | "projects";

export default function MapPage() {
  const [filter, setFilter] = useState<MapFilter>("all");
  const [isClient, setIsClient] = useState(false);

  // Set up Leaflet icons on client side
  useState(() => {
    if (typeof window !== "undefined") {
      setIsClient(true);
    }
  });

  const showReports = filter === "all" || filter === "reports";
  const showProjects = filter === "all" || filter === "projects";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        title="Carte interactive"
        description="Visualisez les signalements et projets de Bingerville sur la carte."
      />

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { value: "all" as MapFilter, label: "Tout afficher" },
          { value: "reports" as MapFilter, label: "Signalements" },
          { value: "projects" as MapFilter, label: "Projets" },
        ].map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f.value
                ? "bg-[#0B6623] text-white"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <Card className="p-0 overflow-hidden">
            <div className="h-[500px] lg:h-[600px]">
              {isClient ? (
                <>
                  <link
                    rel="stylesheet"
                    href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
                  />
                  <MapContainer
                    center={[5.3364, -3.8867]}
                    zoom={14}
                    style={{ height: "100%", width: "100%" }}
                    scrollWheelZoom={true}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {showReports &&
                      mockReports.map((report) => (
                        <Marker
                          key={report.id}
                          position={[report.location.lat, report.location.lng]}
                        >
                          <Popup>
                            <div className="min-w-[200px]">
                              <h4 className="font-semibold text-sm mb-1">{report.title}</h4>
                              <p className="text-xs text-gray-500 mb-1">
                                {REPORT_CATEGORY_LABELS[report.category]}
                              </p>
                              <p className="text-xs text-gray-600 mb-2">{report.description}</p>
                              <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                                report.status === "resolved" ? "bg-green-100 text-green-800" :
                                report.status === "in_progress" ? "bg-yellow-100 text-yellow-800" :
                                "bg-orange-100 text-orange-800"
                              }`}>
                                {report.status === "resolved" ? "Resolu" :
                                 report.status === "in_progress" ? "En traitement" : "En attente"}
                              </span>
                            </div>
                          </Popup>
                        </Marker>
                      ))}

                    {showProjects &&
                      mockProjects.map((project) => (
                        <Marker
                          key={project.id}
                          position={[project.location.lat, project.location.lng]}
                        >
                          <Popup>
                            <div className="min-w-[200px]">
                              <h4 className="font-semibold text-sm mb-1">{project.title}</h4>
                              <p className="text-xs text-gray-500 mb-1">{project.category}</p>
                              <p className="text-xs text-gray-600 mb-2">{project.description}</p>
                              <div className="flex items-center gap-2">
                                <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                                  <div className="bg-green-600 h-1.5 rounded-full" style={{ width: `${project.progress}%` }} />
                                </div>
                                <span className="text-xs font-medium">{project.progress}%</span>
                              </div>
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                  </MapContainer>
                </>
              ) : (
                <div className="h-full flex items-center justify-center bg-gray-100">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-[#0B6623] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-500">Chargement de la carte...</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Sidebar legend */}
        <div className="space-y-4">
          <Card>
            <h3 className="font-semibold text-gray-900 mb-3">Legende</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 bg-orange-500 rounded-full" />
                <span>Signalement en attente</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span>Signalement en traitement</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 bg-green-600 rounded-full" />
                <span>Signalement resolu</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 bg-blue-600 rounded-full" />
                <span>Projet</span>
              </div>
            </div>
          </Card>

          {/* List of items */}
          {showReports && (
            <Card>
              <h3 className="font-semibold text-gray-900 mb-3">Signalements ({mockReports.length})</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {mockReports.map((report) => (
                  <div key={report.id} className="flex items-start justify-between text-sm pb-2 border-b border-gray-50 last:border-0">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-gray-900 truncate">{report.title}</p>
                      <p className="text-xs text-gray-500">{report.location.address}</p>
                    </div>
                    <Badge status={report.status} />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {showProjects && (
            <Card>
              <h3 className="font-semibold text-gray-900 mb-3">Projets ({mockProjects.length})</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {mockProjects.map((project) => (
                  <div key={project.id} className="flex items-start justify-between text-sm pb-2 border-b border-gray-50 last:border-0">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-gray-900 truncate">{project.title}</p>
                      <p className="text-xs text-gray-500">{project.category}</p>
                    </div>
                    <Badge status={project.status} />
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
