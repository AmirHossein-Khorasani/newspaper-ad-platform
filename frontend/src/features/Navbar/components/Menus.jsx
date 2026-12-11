import { NavLink } from "react-router";
import menus from "../../../data/menus";

const Menus = () => {
  return (
    <div className="hidden md:flex gap-8 font-bold text-sm">
      {menus.map((menu) => {
        return (
          <NavLink
            key={menu.id}
            to={menu.to}
            className={({ isActive }) => {
              return isActive
                ? "relative text-amber-500 pb-1 border-b-2 border-amber-500"
                : "relative text-slate-300 hover:text-amber-400 pb-1 transition-colors duration-300 after:absolute after:bottom-0 after:right-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-amber-400 after:transition-all after:duration-500";
            }}
          >
            {menu.title}
          </NavLink>
        );
      })}
    </div>
  );
};

export default Menus;
