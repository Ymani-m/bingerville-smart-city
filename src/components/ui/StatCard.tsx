import Card from "./Card";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: "up" | "down" | "stable";
  description?: string;
}

export default function StatCard({ label, value, icon, trend, description }: StatCardProps) {
  return (
    <Card hover>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {description && <p className="text-xs text-gray-400 mt-1">{description}</p>}
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-[#0B6623]">
            {icon}
          </div>
          {trend && (
            <span className={`text-xs font-medium ${
              trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-gray-500"
            }`}>
              {trend === "up" ? "▲" : trend === "down" ? "▼" : "—"}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
