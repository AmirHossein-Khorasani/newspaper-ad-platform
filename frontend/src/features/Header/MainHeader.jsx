import HeaderBrand from "./components/HeaderBrand";
import HeaderDate from "../../features/Header/components/HeaderDate";
const MainHeader = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 md:py-6 relative z-10 flex flex-col md:flex-row justify-between items-center md:items-end gap-6">
      <HeaderBrand />
      <HeaderDate />
    </div>
  );
};

export default MainHeader;
