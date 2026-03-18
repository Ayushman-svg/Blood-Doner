function DonorSectionHeader({ count, loading, selectedGroup }) {
  if (loading) return (
    <div className="flex items-center justify-between px-2">
      <h2 className="text-xl font-bold text-gray-900">Find Donors</h2>
    </div>
  );

  return (
    <div className="flex items-center justify-between px-2">
      <h2 className="text-xl font-bold text-gray-900">Find Donors</h2>
      <div className="flex items-center gap-2 bg-red-50 px-3 py-1 rounded-full border border-red-100 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></span>
        <span className="text-[10px] font-black text-red-600 uppercase tracking-tighter">
          {count} {selectedGroup !== "All" ? selectedGroup : ""} Available Now
        </span>
      </div>
    </div>
  );
}

export default DonorSectionHeader;
