const stats = [
  { label: "Habitants", value: "115 000" },
  { label: "Projets en cours", value: "10" },
  { label: "Services en ligne", value: "15+" },
  { label: "Signalements resolus", value: "212" },
];

export default function StatsStrip() {
  return (
    <section className="bg-[#0B6623] text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl sm:text-4xl font-bold">{stat.value}</p>
              <p className="text-green-200 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
