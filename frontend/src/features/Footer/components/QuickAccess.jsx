import { Link } from "react-router";
import menus from "../../../data/footerMenus";
import SectionTitle from "./SectionTitle";

const QuickAccess = () => {
  return (
    <div>
      <SectionTitle title={"دسترسی سریع"} borderColor={"border-blue-500"} />
      <ul className="flex flex-col gap-3 text-sm font-bold">
        {menus.map((menu) => {
          return (
            <li>
              <Link
                className="hover:text-amber-400 hover:translate-x-[-5px] transition-all flex items-center gap-2"
                key={menu.id}
                to={menu.to}
              >
                <span>-</span>
                {menu.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default QuickAccess;
