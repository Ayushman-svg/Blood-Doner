import Card from "../ui/Card";
import Button from "../ui/Button";

function DonorCard({ donor, requested, onRequest }) {
  return (
    <Card className="flex items-center gap-4 transition-all duration-300 hover:shadow-2xl">

      <div className="flex-grow min-w-0">
        <h2 className="text-base font-bold text-gray-800 truncate">{donor.name}</h2>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs font-semibold px-2 py-0.5 bg-red-50 text-red-600 rounded-md">
            {donor.bloodGroup}
          </span>
          <span className="text-xs text-gray-500 truncate flex items-center gap-1">
            <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <span className="truncate">{donor.city}</span>
          </span>
        </div>
      </div>
    

      <div className="flex-shrink-0 ml-auto">
        {requested ? (
          <div className="flex items-center gap-1 px-2.5 py-1.5 bg-green-50 text-green-600 rounded-xl font-bold text-[10px] sm:text-xs animate-fade-in border border-green-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            <span className="whitespace-nowrap">Sent</span>
          </div>
        ) : (
          <Button 
            onClick={() => onRequest(donor.id)} 
            variant="outline" 
            className={`text-[10px] sm:text-xs px-3 sm:px-4 py-2 border-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm ${!donor.available ? 'opacity-30' : ''}`}
            disabled={!donor.available}
          >
             <span className="whitespace-nowrap">{donor.available ? 'Request' : 'N/A'}</span>
          </Button>
        )}
      </div>
    </Card>
  );
}

export default DonorCard;