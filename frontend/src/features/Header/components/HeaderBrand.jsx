const HeaderBrand = () => {
  return (
    <div className="flex items-center gap-5 md:gap-6 text-center md:text-right">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-800 rounded-2xl shadow-lg border border-slate-700 p-1.5 relative group hover:border-amber-400 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(245,158,11,0.3)] transition-all duration-300 cursor-pointer">
        <img
          src="https://img.icons8.com/fluency/512/news.png"
          alt="لوگو"
          className="w-full h-full object-cover rounded-xl relative z-10 brightness-110"
        />
      </div>
      <div className="flex flex-col">
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-2 relative inline-block cursor-pointer hover:text-amber-400 transition-colors">
          شـــرکت ماهان
        </h1>
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-2">
          <h2 className="text-sm md:text-base font-bold text-slate-400">
            سامانه هوشمند پذیرش و چاپ آگهی
          </h2>
          <span className="hidden md:block w-1.5 h-1.5 bg-slate-600 rounded-full mx-1"></span>
          <span className="text-amber-400 text-xs font-bold bg-amber-950/40 px-2.5 py-1 rounded-md border border-amber-800/50">
            دارای مجوز رسمی
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeaderBrand;
