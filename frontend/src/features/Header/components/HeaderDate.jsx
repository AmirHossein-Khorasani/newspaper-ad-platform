import { useEffect, useState } from "react";
import { FcAlarmClock } from "react-icons/fc";

const HeaderDate = () => {
  const [timer, setTimer] = useState(new Date());
  const [date, setDate] = useState(
    new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date()),
  );
  useEffect(() => {
    const interVal = setInterval(() => {
      setTimer(new Date());
      setDate(
        new Intl.DateTimeFormat("fa-IR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date()),
      );
    }, 1000);
    return () => {
      clearInterval(interVal);
    };
  }, []);
  const hour = timer.getHours().toString().padStart(2, "0");
  const minute = timer.getMinutes().toString().padStart(2, "0");
  return (
    <div className="hidden md:flex items-center gap-4 bg-slate-800/50 px-6 py-3 rounded-2xl border border-slate-700 hover:border-amber-500/50 hover:bg-slate-800 transition-all cursor-default">
      <div
        className="text-left border-l-2 border-slate-600 pl-4 flex flex-col justify-center"
        dir="ltr"
      >
        <div className="flex items-center justify-end text-xl md:text-2xl font-black text-white mb-0.5">
          <span>{hour}</span>
          <span className="text-amber-500 animate-pulse mx-0.5">:</span>
          <span>{minute}</span>
        </div>
        <div
          className="text-[11px] md:text-xs font-bold text-slate-400 flex items-center justify-end gap-1.5"
          dir="rtl"
        >
          <span>امروز،{date}</span>
        </div>
      </div>
      <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-600 text-xl relative shadow-inner">
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500 border-2 border-slate-800"></span>
        </span>
        <FcAlarmClock />
      </div>
    </div>
  );
};

export default HeaderDate;
