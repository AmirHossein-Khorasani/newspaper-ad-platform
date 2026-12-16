import { Link } from "react-router";
const Login = () => {
  return (
    <div
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-12"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-violet-200/60 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/60 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/50 blur-3xl" />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-violet-300/40 to-indigo-300/40 blur-xl" />

        <div className="relative rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-2xl shadow-indigo-950/10 backdrop-blur-xl sm:p-10">
          {/* Header */}
          <div className="mb-9 text-center">
            <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.7}
                stroke="currentColor"
                className="h-8 w-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m-3 0 3-3m0 0-3-3m3 3H3"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
              خوش برگشتی!
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              برای ورود به حساب کاربری، اطلاعات خود را وارد کنید
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-6" noValidate>
            {/* Phone or Email */}
            <div className="space-y-2.5">
              <label
                htmlFor="identifier"
                className="block text-sm font-semibold text-slate-700"
              >
                شماره تلفن یا ایمیل
              </label>

              <div className="group relative">
                <input
                  id="identifier"
                  type="text"
                  autoComplete="username"
                  placeholder="شماره تلفن یا ایمیل خود را وارد کنید"
                  className="peer w-full rounded-xl border border-slate-200 bg-slate-50/80 py-4 pr-12 pl-4 text-right text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.7}
                  stroke="currentColor"
                  className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors duration-200 peer-focus:text-indigo-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"
                  />
                </svg>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-slate-700"
                >
                  رمز عبور
                </label>

                <a
                  href="/forgot-password"
                  className="text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-800"
                >
                  رمز عبور را فراموش کردید؟
                </a>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="رمز عبور خود را وارد کنید"
                  className="peer w-full rounded-xl border border-slate-200 bg-slate-50/80 py-4 pr-12 pl-4 text-right text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.7}
                  stroke="currentColor"
                  className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors duration-200 peer-focus:text-indigo-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5A2.25 2.25 0 0 0 19.5 19.5v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                  />
                </svg>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group relative flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-l from-violet-600 to-indigo-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-300/60 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>ورود به حساب کاربری</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                />
              </svg>
            </button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-l from-slate-200 to-transparent" />

            <span className="text-xs text-slate-400">یا</span>

            <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
          </div>

          {/* Register Link */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="text-slate-500">هنوز حساب کاربری ندارید؟</span>

            <Link
              to="/user/register"
              className="font-bold text-indigo-600 transition-colors hover:text-indigo-800"
            >
              ثبت نام کنید
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs leading-6 text-slate-400">
          ورود شما به معنی پذیرش
          <a
            href="/terms"
            className="mx-1 font-medium text-slate-500 transition-colors hover:text-indigo-600"
          >
            قوانین و مقررات
          </a>
          است.
        </p>
      </div>
    </div>
  );
};

export default Login;
