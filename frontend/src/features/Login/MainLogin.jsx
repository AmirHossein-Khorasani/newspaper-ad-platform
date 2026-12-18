import { Link, useNavigate } from "react-router";
import inputs from "../../data/loginInputFields";
import Input from "./components/Input";
import { useForm, FormProvider } from "react-hook-form";
import { FaArrowLeft } from "react-icons/fa6";
import { zodResolver } from "@hookform/resolvers/zod";
import loginSchema from "../../validations/loginValidation";
import { publicApi } from "../../services/axios/api";
import { notify } from "../../utils/notify";
const MainLogin = () => {
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, ...otherMethods } = methods;
  const {
    formState: { isSubmitting },
  } = otherMethods;
  const loginUser = async (data) => {
    try {
      await publicApi.post("account/api/token/", data);
      notify.success("شما با موفقیت وارد شده اید ");
      setTimeout(() => {
        navigate("/", {
          replace: true,
        });
      }, 2500);
    } catch (error) {
      const serverError = error?.response?.data?.detail;
      if (!serverError) {
        notify.error("مشکلی در ارتباط با سرور به وجود امده است");
        return;
      }

      notify.error(serverError);
    }
  };
  return (
    <>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-violet-200/60 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/60 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/50 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-violet-300/40 to-indigo-300/40 blur-xl" />

        <div className="relative rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-2xl shadow-indigo-950/10 backdrop-blur-xl sm:p-10">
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

          <FormProvider {...otherMethods}>
            <form
              className="space-y-6"
              noValidate
              onSubmit={handleSubmit(loginUser)}
            >
              {inputs.map((input) => {
                return <Input key={input.id} {...input} />;
              })}
              <button
                type="submit"
                className="group relative flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-l from-violet-600 to-indigo-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-300/60 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSubmitting}
              >
                <span>ورود به حساب کاربری</span>

                <FaArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
              </button>
            </form>
          </FormProvider>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-l from-slate-200 to-transparent" />

            <span className="text-xs text-slate-400">یا</span>

            <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
          </div>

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
    </>
  );
};

export default MainLogin;
