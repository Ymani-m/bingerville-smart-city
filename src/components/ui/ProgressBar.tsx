interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
}

export default function ProgressBar({ value, color = "bg-[#0B6623]" }: ProgressBarProps) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div
        className={`h-2.5 rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
