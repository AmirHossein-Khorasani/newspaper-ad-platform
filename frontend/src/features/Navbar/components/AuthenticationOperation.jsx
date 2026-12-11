import { Link } from "react-router";
const AuthenticationOperation = () => {
  return (
    <Link
      to="user/login"
      className="text-slate-900 font-black bg-gradient-to-r from-amber-400 to-yellow-500 px-5 md:px-6 py-2.5 rounded-lg hover:from-amber-500 hover:to-yellow-600 transition-all text-sm md:text-base border border-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:-translate-y-0.5 cursor-pointer"
    >
      ورود / ثبت‌نام
    </Link>
  );
};

export default AuthenticationOperation;
