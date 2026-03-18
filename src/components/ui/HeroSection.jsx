function HeroSection({ heroImg }) {
  return (
    <div className="hidden lg:flex gap-10 items-center bg-white p-8 rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-50">
      <div className="flex-1 space-y-4">
        <h1 className="text-5xl font-black text-gray-900 leading-[1.1]">
          Blood <span className="text-red-600 tracking-tighter">Plus</span>
        </h1>
        <p className="text-gray-500 font-medium text-lg leading-relaxed">
          Simplify The Process Of Blood Donation And Managing. Helping People Had Never Been Such Easy!
        </p>
      </div>
      <div className="flex-1">
        <img
          src={heroImg}
          alt="Hero"
          className="w-full transform hover:scale-105 transition-transform duration-500 rounded-3xl"
        />
      </div>
    </div>
  );
}

export default HeroSection;
