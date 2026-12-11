import clsx from "clsx";
import {
  VARIANTS,
  DEFAULT_VARIANTS,
} from "../../../../constants/newspapersCardVariant";

const NewspapersCard = ({ title, key_word }) => {
  const styles = VARIANTS[key_word] || DEFAULT_VARIANTS;

  return (
    <div
      className={clsx(
        "bg-slate-800 border border-slate-700 rounded-xl px-3 py-4 flex items-center justify-center min-h-24 h-auto hover:bg-slate-700 transition-all duration-300 group cursor-pointer relative overflow-hidden",
        styles.hover,
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <span
        className={clsx(
          "w-full text-center font-black text-lg md:text-xl lg:text-2xl text-slate-400 leading-tight break-words text-balance transition-all duration-300 z-10 drop-shadow-md",
          styles.textHover,
        )}
      >
        {title}
      </span>
    </div>
  );
};

export default NewspapersCard;
