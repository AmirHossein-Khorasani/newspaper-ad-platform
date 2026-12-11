import ContactUs from "./ContactUs";
import Introduction from "./Introduction";
import QuickAccess from "./QuickAccess";

const TopBar = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-right">
      <Introduction />
      <QuickAccess />
      <ContactUs />
    </div>
  );
};

export default TopBar;
