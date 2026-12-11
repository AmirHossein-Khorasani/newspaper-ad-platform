import AuthenticationOperation from "./components/AuthenticationOperation";
import Menus from "./components/Menus";
import NavBarButton from "./components/NavBarButton";

const MainNavbar = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <NavBarButton />
        <Menus />
      </div>
      <AuthenticationOperation />
    </div>
  );
};

export default MainNavbar;
