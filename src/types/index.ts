// Core types for the Bingerville Smart City platform

export interface Report {
  id: string;
  title: string;
  description: string;
  category: ReportCategory;
  location: { lat: number; lng: number; address: string };
  photoUrl?: string;
  status: "pending" | "in_progress" | "resolved";
  createdAt: string;
  citizenName: string;
  citizenEmail: string;
}

export type ReportCategory =
  | "voirie"
  | "eclairage"
  | "dechets"
  | "eau"
  | "securite"
  | "autre";

export const REPORT_CATEGORY_LABELS: Record<ReportCategory, string> = {
  voirie: "Voirie & Routes",
  eclairage: "Eclairage public",
  dechets: "Dechets & Proprete",
  eau: "Eau & Assainissement",
  securite: "Securite",
  autre: "Autre",
};

export interface Project {
  id: string;
  title: string;
  description: string;
  status: "planned" | "ongoing" | "completed";
  budget: number;
  startDate: string;
  endDate?: string;
  location: { lat: number; lng: number };
  category: string;
  progress: number; // 0-100
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  active: boolean;
  createdAt: string;
  endsAt: string;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Feedback {
  id: string;
  subject: string;
  message: string;
  citizenName: string;
  citizenEmail: string;
  createdAt: string;
  category: string;
}

export interface ServiceForm {
  id: string;
  type: "birth_certificate" | "death_certificate" | "marriage_certificate" | "residence_certificate" | "other";
  status: "draft" | "submitted" | "processing" | "completed" | "rejected";
  submittedAt?: string;
  data: Record<string, string>;
}

export interface DashboardStats {
  totalReports: number;
  resolvedReports: number;
  pendingReports: number;
  totalProjects: number;
  completedProjects: number;
  taxRevenue: number;
  population: number;
  monthlyReports: { month: string; count: number }[];
  monthlyRevenue: { month: string; amount: number }[];
  reportsByCategory: { category: string; count: number }[];
  projectsByStatus: { status: string; count: number }[];
}

export interface OpenDataMetric {
  label: string;
  value: string | number;
  unit?: string;
  trend?: "up" | "down" | "stable";
  description: string;
}
