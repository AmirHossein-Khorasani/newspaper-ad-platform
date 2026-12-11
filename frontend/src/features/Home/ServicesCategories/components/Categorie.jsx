import clsx from "clsx";
import CATEGORIES_VARIANT, {
  DEFAULT_VARIANT,
} from "../../../../constants/categoriesVariant";
const Categorie = ({ title, description, key_word }) => {
  const styles = CATEGORIES_VARIANT[key_word] || DEFAULT_VARIANT;

  return (
    <div
      className={clsx(
        "bg-slate-800  rounded-2xl p-6 transition-all duration-300 group cursor-pointer hover:bg-slate-700  hover:-translate-y-2 relative overflow-hidden",
        styles.border,
        styles.hover,
      )}
    >
      <div className="absolute -left-6 -top-6 w-24 h-24 bg-amber-500/20 rounded-full blur-2xl group-hover:bg-amber-500/30 transition-all"></div>
      <h3
        className={clsx(
          "text-xl flex gap-2 font-black  mb-3 group-hover:scale-105 group-hover:text-amber-300 transition-all origin-right relative z-10",
          styles.textColor,
        )}
      >
        <span className="text-2xl ml-1">
          <styles.Icon />
        </span>
        {title}
      </h3>
      <p className="text-slate-300 font-medium text-sm leading-loose relative z-10">
        {description}
      </p>
    </div>
  );
};

export default Categorie;
