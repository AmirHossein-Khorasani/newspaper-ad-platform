import BackGround from "../../../features/Header/components/BackGround";
import MainHeader from "../../../features/Header/MainHeader";

const Header = () => {
  return (
    <header className="bg-[#0f172a] relative overflow-hidden border-b border-slate-800">
      <BackGround />
      <MainHeader />
    </header>
  );
};

export default Header;
