import { useReducer, useState } from "react";

import inputs from "../../data/inputField";
import Input from "./components/Input";
import registerSchema from "../../validations/registerValidation";
import { useMutation } from "../../hooks/useMutation";
const registerReducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "UPDATE_FIELD": {
      return {
        ...state,
        [payload.name]: payload.value,
      };
    }
    default: {
      return state;
    }
  }
};

const MainRegister = () => {
  const [state, dispatch] = useReducer(registerReducer, {
    full_name: "",
    phone: "",
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const [validationErrors, setValidationErrors] = useState({});
  const { data, loading, error, sendRequest } = useMutation(
    "http://127.0.0.1:8000/account/api/register/",
    { method: "POST" },
  );

  const registerUser = async (event) => {
    event.preventDefault();
    const result = registerSchema.safeParse(state);
    if (result.success) {
      try {
        await sendRequest(result.data);
      } catch (error) {
        console.log("Server errors:", error.response);
      }
    } else {
      setValidationErrors(result.error.issues);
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

      <form className="space-y-5" onSubmit={registerUser}>
        {inputs.map((input) => {
          return (
            <div key={input.id}>
              <Input
                {...input}
                state={state}
                onDispatch={dispatch}
                serverError={error?.response?.[input.id]}
                validationError={
                  validationErrors.length > 0
                    ? validationErrors.find((error) => {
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
