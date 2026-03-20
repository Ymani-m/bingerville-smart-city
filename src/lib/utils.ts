// Utility functions for the Bingerville Smart City platform

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-CI", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amount) + " FCFA";
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export function formatDateShort(dateString: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(dateString));
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "planned":
      return "bg-blue-100 text-blue-800";
    case "ongoing":
    case "in_progress":
      return "bg-yellow-100 text-yellow-800";
    case "completed":
    case "resolved":
      return "bg-green-100 text-green-800";
    case "pending":
      return "bg-orange-100 text-orange-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    planned: "Planifie",
    ongoing: "En cours",
    completed: "Termine",
    pending: "En attente",
    in_progress: "En traitement",
    resolved: "Resolu",
    submitted: "Soumis",
    processing: "En cours",
    rejected: "Rejete",
    draft: "Brouillon",
  };
  return labels[status] || status;
}

export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
