import { Link } from "react-router";
import icons from "../../../data/chatIcons";
import CHAT_ICON_VARIANT from "../../../constants/chatIconVariant";
import clsx from "clsx";
const AllIcons = () => {
  return (
    <div className="flex flex-col gap-3 translate-y-10 opacity-0 invisible group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible transition-all duration-300 origin-bottom">
      {icons.map((icon) => {
        const styles = CHAT_ICON_VARIANT[icon.keyWord];
        return (
          <Link
            key={icon.id}
            to={icon.to}
            className={clsx(
              "w-12 h-12  rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all",
              styles.bg,
            )}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d={icon.svg} />
            </svg>
          </Link>
        );
      })}
    </div>
  );
};

export default AllIcons;
