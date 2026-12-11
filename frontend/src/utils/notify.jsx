import toast from "react-hot-toast";

export const notify = {
  success: (title, subtitle = "") => {
    return toast.custom(
      (t) => (
        <div
          dir="rtl"
          className={`relative flex min-w-[320px] max-w-md items-center justify-between gap-4 overflow-hidden rounded-3xl border border-emerald-300/80 bg-white/90 p-4 shadow-2xl shadow-emerald-500/10 backdrop-blur-xl transition-all duration-300 ${
            t.visible
              ? "translate-y-0 opacity-100 scale-100"
              : "-translate-y-4 opacity-0 scale-95"
          }`}
        >
          <div className="absolute bottom-0 right-0 top-0 w-1.5 bg-gradient-to-b from-emerald-400 to-teal-500" />

          <div className="flex flex-col pr-2">
            <h4 className="text-sm font-black text-gray-800 leading-snug">
              {title}
            </h4>
            {subtitle && (
              <p className="mt-1 text-xs font-medium text-gray-500 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-md shadow-emerald-300">
            <svg
              className="h-6 w-6 stroke-[3]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
      ),
      { duration: 4000 },
    );
  },

  error: (title, subtitle = "") => {
    return toast.custom(
      (t) => (
        <div
          dir="rtl"
          className={`relative flex min-w-[320px] max-w-md items-center justify-between gap-4 overflow-hidden rounded-3xl border border-rose-300/80 bg-white/90 p-4 shadow-2xl shadow-rose-500/10 backdrop-blur-xl transition-all duration-300 ${
            t.visible
              ? "translate-y-0 opacity-100 scale-100"
              : "-translate-y-4 opacity-0 scale-95"
          }`}
        >
          <div className="absolute bottom-0 right-0 top-0 w-1.5 bg-gradient-to-b from-rose-500 to-red-500" />

          <div className="flex flex-col pr-2">
            <h4 className="text-sm font-black text-gray-800 leading-snug">
              {title}
            </h4>
            {subtitle && (
              <p className="mt-1 text-xs font-medium text-gray-500 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-rose-500 to-red-400 text-white shadow-md shadow-rose-300">
            <svg
              className="h-6 w-6 stroke-[3]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>
      ),
      { duration: 4000 },
    );
  },
};
