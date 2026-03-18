import Card from "./Card";

function StatsGrid({ donors, loading, requestedCount }) {
  const activeCitiesCount = donors ? [...new Set(donors.map(d => d.city))].length : 0;

  const stats = [
    { label: "Donor Database", val: loading ? "..." : donors.length, color: "bg-red-50 text-red-600" },
    { label: "Active Cities", val: loading ? "..." : activeCitiesCount || "0", color: "bg-orange-50 text-orange-600" },
    { label: "Join Daily", val: "50", color: "bg-blue-50 text-blue-600" },
    { label: "Sent Requests", val: loading ? "..." : requestedCount, color: "bg-green-50 text-green-600" }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-gray-800 px-1 italic">Our Contribution</h3>
          <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
        </div>
        <button className="text-red-500 font-semibold text-sm">See All</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className={`p-4 text-center border-none ${stat.color} shadow-sm hover-lift`}>
            <p className="text-lg font-bold">{stat.val}</p>
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{stat.label}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default StatsGrid;
