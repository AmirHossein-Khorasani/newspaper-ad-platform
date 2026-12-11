const SmartSystemTitle = () => {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/70 to-transparent"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-6 pb-12 z-10 pointer-events-none">
        <h2 className="text-3xl md:text-6xl font-black text-white mb-4 leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          سامانه هوشمند <span className="text-amber-400">ثبت آگهی</span>
        </h2>
        <p className="text-slate-200 text-sm md:text-lg max-w-3xl leading-loose font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          در کمترین زمان و با کمترین هزینه نسبت به ثبت آگهی تجاری، دادگستری و
          ثبتی اقدام کنید و{" "}
          <span className="text-amber-400 font-black">
            نسخه کاغذی را رایگان
          </span>{" "}
          در آدرس خود دریافت نمایید.
        </p>
      </div>
    </>
  );
};

export default SmartSystemTitle;
