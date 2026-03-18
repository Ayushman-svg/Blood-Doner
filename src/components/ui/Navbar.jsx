import Button from "./Button";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm px-6 py-4 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
           <div className="h-10 w-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-200">
             <span className="text-white text-xl font-black">B+</span>
           </div>
           <h2 className="text-2xl font-black text-gray-900 tracking-tight hidden sm:block">
             Blood <span className="text-red-600">Plus</span>
           </h2>
        </div>

        <nav className="flex items-center gap-6 md:gap-10">
          <a href="#" className="text-sm md:text-base font-bold text-red-600 hover:text-red-700 transition">Home</a>
          <a href="#" className="text-sm md:text-base font-bold text-gray-500 hover:text-red-600 transition">Contact us</a>
          <Button className="hidden md:flex px-6 py-2 rounded-xl text-sm shadow-md hover:shadow-lg transition-all active:scale-95">
            Donate Now
          </Button>
        </nav>
        
        <button className="md:hidden p-2 text-gray-500 hover:text-red-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
