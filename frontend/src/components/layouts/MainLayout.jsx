import { Outlet } from "react-router";
import Header from "../common/Header/Header";
import Navbar from "../common/Navbar/Navbar";
import Footer from "../common/Footer/Footer";
import ChatBar from "../common/ChatBar/ChatBar";

const MainLayout = () => {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#0f172a] text-slate-200 font-sans flex flex-col selection:bg-amber-500 selection:text-slate-900"
    >
      <Header />
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 mt-6 md:mt-8 pb-20">
        <Outlet />
      </main>
      <Footer />
      <ChatBar />
    </div>
  );
};

export default MainLayout;
