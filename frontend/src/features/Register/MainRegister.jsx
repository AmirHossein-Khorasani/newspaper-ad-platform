import { useReducer, useState } from "react";
import inputs from "../../data/inputField";
import Input from "./components/Input";
import registerSchema from "../../validations/registerValidation";
import { publicApi } from "../../services/axios/api";
import { useNavigate } from "react-router";
import { notify } from "../../utils/notify";
const registerReducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "UPDATE_FIELD": {
      const { name, value } = payload;
      return {
        ...state,
        [name]: value,
      };
    }
    default: {
      return state;
    }
  }
};
const MainRegister = () => {
  const [errors, setErrors] = useState({
    serverErrors: null,
    validationErrors: null,
  });
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(registerReducer, {
    full_name: "",
    username: "",
    phone: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const registerUser = async (event) => {
    event.preventDefault();
    setErrors({
      serverErrors: null,
      validationErrors: null,
    });
    const result = registerSchema.safeParse(state);
    if (result.success) {
      try {
        await publicApi.post("account/api/register/", result.data);
        notify.success(
          "ثبت‌ نامت با موفقیت انجام شد!",
          "خوش اومدی؛ حساب کاربریت آماده‌ست 🚀",
        );
        setTimeout(() => {
          navigate("/user/login", {
            replace: true,
          });
        }, 2500);
      } catch (error) {
        const response = error.response?.data;
        if (response) {
          setErrors((prev) => {
            return {
              ...prev,
              serverErrors: response,
            };
          });
        } else {
          setErrors((prev) => {
            return {
              ...prev,
              serverErrors: {
                "non-field-error": [
                  "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.",
                ],
              },
            };
          });
        }
      }
    } else {
      setErrors((prev) => {
        return {
          ...prev,
          validationErrors: result.error.issues,
        };
      });
    }
  };
  const clearFieldError = (fieldName) => {
    setErrors((prev) => {
      return {
        ...prev,
        validationErrors: prev.validationErrors?.filter((issue) => {
          return issue.path[0] !== fieldName;
        }),
        serverErrors: prev.serverErrors
          ? Object.fromEntries(
              Object.entries(prev.serverErrors).filter(
                ([name]) => name !== fieldName,
              ),
            )
          : null,
      };
    });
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

      <form className="space-y-5" onSubmit={registerUser}>
        {inputs.map((input) => {
          return (
            <div key={input.id}>
              <Input
                {...input}
                state={state}
                onFieldChange={clearFieldError}
                onDispatch={dispatch}
                serverError={
                  errors.serverErrors ? errors.serverErrors[input.id] : null
                }
                validationError={
                  errors.validationErrors?.length > 0
                    ? errors.validationErrors.find((error) => {
                        return error.path[0] === input.id;
                      })
                    : null
                }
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
