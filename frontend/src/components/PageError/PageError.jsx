import { Activity } from "react";
import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

const PageError = ({
  title = "خطا در دریافت اطلاعات",
  message = "ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کنید.",
  onRetry,
}) => {
  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-slate-950 px-4"
    >
      <div className="max-w-md w-full p-6 bg-slate-900 border border-red-500/30 rounded-2xl text-center space-y-5 shadow-xl">
        <div className="w-14 h-14 mx-auto rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
          <FiAlertTriangle className="text-2xl" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-black text-white">{title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{message}</p>
        </div>

        <Activity mode={onRetry ? "visible" : "hidden"}>
          <button
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
          >
            <FiRefreshCw className="text-base" />
            <span>تلاش مجدد</span>
          </button>
        </Activity>
      </div>
    </div>
  );
};

export default PageError;
