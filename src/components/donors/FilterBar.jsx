import Button from "../ui/Button";

function FilterBar({
  bloodGroups,
  selectedGroup,
  setSelectedGroup,
  searchCity,
  setSearchCity,
  availabilityMap = {},
}) {
  return (
    <div className="flex flex-col gap-6 mb-8">
      <div className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search city..."
          className="w-full pl-14 pr-6 py-4 bg-white border border-gray-100 rounded-[2rem] shadow-sm focus:ring-4 focus:ring-red-500/10 focus:border-red-500 transition-all outline-none text-gray-700"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        />
      </div>

      {/* Blood Group Selector */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">Blood Group</h3>
          <button className="text-red-500 font-semibold text-sm hover:underline">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto py-4 px-2 -mx-2 no-scrollbar">
          {bloodGroups.map((group) => {
            const count = availabilityMap[group] || 0;
            return (
              <Button
                key={group}
                variant="group"
                onClick={() => setSelectedGroup(group)}
                active={selectedGroup === group}
                className="flex-shrink-0 flex items-center gap-2 px-6"
              >
                <span className="font-black">{group}</span>
                {count > 0 && (
                  <span className={`text-[10px] px-1.5 rounded-full ${selectedGroup === group ? 'bg-white/20 text-white' : 'bg-red-50 text-red-600'}`}>
                    {count}
                  </span>
                )}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;