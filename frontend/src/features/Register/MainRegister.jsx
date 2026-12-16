import inputs from "../../data/inputField";
import Input from "./components/Input";
import registerSchema from "../../validations/registerValidation";
import { publicApi } from "../../services/axios/api";
import { Link, useNavigate } from "react-router";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { notify } from "../../utils/notify";
import clsx from "clsx";
const MainRegister = () => {
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      full_name: "",
      username: "",
      phone: "",
      email: "",
      password: "",
      confirm_password: "",
    },
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });
  const {
    handleSubmit,
    setError,
    reset,
    formState: { isSubmitting },
  } = methods;

  const registerUser = async (data) => {
    try {
      await publicApi.post("account/api/register/", data);
      notify.success("شما با موفقیت ثبت نام شده اید");

      navigate("/", {
        replace: true,
      });

      reset();
    } catch (error) {
      const responseError = error.reponse;

      if (!responseError) {
        notify.error("ارتباط با سرور برقرار نشد");
        return;
      }
      if (responseError.status >= 500) {
        notify.error("خطایی در سرور رخ داده است");
        return;
      }
      const serverError = Object.entries(error?.response.data);
      serverError.forEach((issue) => {
        setError(issue[0], {
          message: issue[1][0],
        });
      });
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/60 bg-white/95 p-8 shadow-2xl backdrop-blur-xl">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 text-3xl text-white shadow-lg">
          ✦
        </div>

        <h1 className="text-3xl font-bold text-gray-800">ثبت نام</h1>

        <p className="mt-3 text-sm text-gray-500">
          برای ایجاد حساب کاربری اطلاعات زیر را وارد کنید
        </p>
      </div>

      <FormProvider {...methods}>
        <form
          className="space-y-5"
          onSubmit={handleSubmit(registerUser)}
          noValidate
        >
          {inputs.map((input) => {
            return <Input key={input.id} {...input} />;
          })}

          <button
            type="submit"
            disabled={isSubmitting}
            className={clsx(
              "w-full rounded-xl bg-gradient-to-l from-violet-600 to-blue-600",
              "py-4 font-bold text-white shadow-lg shadow-indigo-200",
              "transition duration-200",
              isSubmitting
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]",
            )}
          >
            {isSubmitting ? "در حال ثبت نام..." : "ثبت نام"}
          </button>
        </form>
      </FormProvider>

      <p className="mt-7 text-center text-sm text-gray-500">
        قبلاً ثبت نام کرده‌اید؟
        <Link
          to="/user/login"
          className="mr-1 font-bold text-indigo-600 hover:text-violet-600"
        >
          وارد شوید
        </Link>
      </p>
    </div>
  );
};

export default MainRegister;
