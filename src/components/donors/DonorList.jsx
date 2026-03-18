import DonorCard from "./DonorCard";

function DonorList({ donors, requestedMap, onRequest }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-gray-800">Blood Donors</h3>
        <button className="text-red-500 font-semibold text-sm hover:underline">See All</button>
      </div>

      {donors.length === 0 ? (
        <p className="text-center text-gray-400 py-10 bg-white/50 rounded-[2rem] border-2 border-dashed border-gray-100">
          No donors found in this area.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {donors.map((donor) => (
            <DonorCard
              key={donor.id}
              donor={donor}
              requested={requestedMap[donor.id]}
              onRequest={onRequest}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DonorList;