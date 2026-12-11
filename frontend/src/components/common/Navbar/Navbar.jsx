import MainNavbar from "../../../features/Navbar/MainNavbar";

const Navbar = () => {
  return (
    <nav className="border-y border-slate-800 bg-slate-900/95 backdrop-blur-md sticky top-0 z-50 shadow-md">
      <MainNavbar />
    </nav>
  );
};

export default Navbar;
