import { Link } from "react-router";
import VARIANTS from "../../../../constants/cardVariant";
import clsx from "clsx";
const RatePlan = ({
  to,
  Icon,
  title,
  desc,
  btnTitle,
  variant = "secondary",
}) => {
  const styles = VARIANTS[variant];
  return (
    <Link
      to={to}
      className={clsx(
        "shine-effect bg-slate-800 p-8 rounded-3xl shadow-2xl border-2 transition-all duration-500 group flex flex-col items-center text-center relative overflow-hidden backdrop-blur-xl hover:-translate-y-3",
        styles.card,
      )}
    >
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

      <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center mb-6 shadow-inner border border-slate-700 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 relative z-10">
        <span className="text-5xl group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.8)] transition-all">
          <Icon className={styles.icon} />
        </span>
      </div>

      <h3
        className={clsx(
          "text-2xl font-black text-white mb-3 transition-colors relative z-10",
          styles.title,
        )}
      >
        {title}
      </h3>

      <p className="text-slate-400 text-sm leading-relaxed mb-8 relative z-10">
        {desc}
      </p>

      <div
        className={clsx(
          "mt-auto border border-slate-600 px-6 py-4 rounded-xl font-black group-hover:scale-[1.02] transition-all duration-300 w-full flex items-center justify-center gap-3 relative z-10 text-lg",
          styles.btn,
        )}
      >
        {btnTitle}
        <svg
          className="w-6 h-6 group-hover:-translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
      </div>
    </Link>
  );
};

export default RatePlan;
