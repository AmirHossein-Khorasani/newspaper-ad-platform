import inputs from "../../data/inputField";
import Input from "./components/Input";
import registerSchema from "../../validations/registerValidation";
import { publicApi } from "../../services/axios/api";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
const MainRegister = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      full_name: "",
      username: "",
      phone: "",
      email: "",
      password: "",
      confirm_password: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const registerUser = async (data) => {
    try {
      await publicApi.post("account/api/register/", data);
      navigate("/", {
        replace: true,
      });
    } catch (error) {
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

      <form
        className="space-y-5"
        onSubmit={handleSubmit(registerUser)}
        noValidate
      >
        {inputs.map((input) => {
          return (
            <div key={input.id}>
              <Input
                {...input}
                register={register}
                inputError={errors[input.id]?.message}
              />
            </div>
          );
        })}

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-l from-violet-600 to-blue-600 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
        >
          ثبت نام
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-gray-500">
        قبلاً ثبت نام کرده‌اید؟
        <a
          href="/login"
          className="mr-1 font-bold text-indigo-600 hover:text-violet-600"
        >
          وارد شوید
        </a>
      </p>
    </div>
  );
};

export default MainRegister;
