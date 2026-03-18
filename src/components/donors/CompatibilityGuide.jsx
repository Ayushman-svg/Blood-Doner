import Card from "../ui/Card";

function CompatibilityGuide() {
  const compatibilityData = [
    { type: "O-", give: "Everyone", recv: "O-", color: "text-red-600", badge: "Universal Donor" },
    { type: "O+", give: "O+, A+, B+, AB+", recv: "O+, O-", color: "text-red-500" },
    { type: "A+", give: "A+, AB+", recv: "A+, A-, O+, O-", color: "text-gray-700" },
    { type: "A-", give: "A+, A-, AB+, AB-", recv: "A-, O-", color: "text-gray-600" },
    { type: "B+", give: "B+, AB+", recv: "B+, B-, O+, O-", color: "text-gray-700" },
    { type: "B-", give: "B+, B-, AB+, AB-", recv: "B-, O-", color: "text-gray-600" },
    { type: "AB+", give: "AB+ only", recv: "Everyone", color: "text-blue-600", badge: "Universal Recipient" },
    { type: "AB-", give: "AB+, AB-", recv: "AB-, A-, B-, O-", color: "text-blue-500" },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-800 px-1 italic">Compatibility Guide</h3>
      <Card className="bg-white border-gray-100 flex flex-col gap-4 shadow-xl shadow-red-500/5 hover:shadow-red-500/10 transition-shadow duration-500">
        <div className="space-y-4">
          {compatibilityData.map((item, i) => (
            <div key={i} className="space-y-2 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center font-black text-gray-900 border border-gray-100 shadow-sm">{item.type}</span>
                {item.badge && (
                  <span className={`text-[8px] font-black uppercase tracking-tighter px-2 py-0.5 rounded-md ${item.badge.includes('Donor') ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4 text-[10px]">
                <div>
                  <p className="text-gray-400 font-bold uppercase tracking-widest mb-1 italic">Donates to</p>
                  <p className={`font-bold ${item.color} leading-tight`}>{item.give}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-bold uppercase tracking-widest mb-1 italic text-right">Receives</p>
                  <p className="font-bold text-gray-800 text-right leading-tight">{item.recv}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default CompatibilityGuide;
