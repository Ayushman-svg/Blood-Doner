import Card from "./Card";

function DonateBanner() {
  return (
    <Card noPadding className="bg-red-900 text-white overflow-hidden relative min-h-[160px] flex items-center">
       <div className="p-8 z-10 space-y-3">
         <h2 className="text-2xl font-bold leading-tight">Donate Blood<br/>Save Life</h2>
         <p className="text-red-200 text-sm font-medium">Join our mission to help humanity.</p>
       </div>
       <div className="absolute right-0 top-0 h-full w-1/2 bg-red-800/30 skew-x-12 translate-x-10"></div>
    </Card>
  );
}

export default DonateBanner;
