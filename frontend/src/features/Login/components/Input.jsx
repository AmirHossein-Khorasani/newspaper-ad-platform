import clsx from "clsx";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { FiAlertCircle } from "react-icons/fi";

const Input = ({ id, label, type, placeholder, Icon }) => {
  const {
    register,
    setFocus,
    formState: { errors },
  } = useFormContext();
  useEffect(() => {
    setFocus("username");
  }, []);

  const inputError = errors[id]?.message;
  return (
    <div className="space-y-2.5">
      <label
        htmlFor="identifier"
        className="block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <div className="group relative">
        <input
          {...register(id)}
          id={id}
          type={type}
          placeholder={placeholder}
          className={clsx(
            "peer w-full rounded-xl border border-slate-200 bg-slate-50/80 py-4 pr-12 pl-4 text-right text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100",
            inputError
              ? [
                  "border-rose-400 bg-rose-50/40 pl-12",
                  "hover:border-rose-500",
                  "focus:border-rose-500 focus:ring-rose-100",
                ]
              : [
                  "border-indigo-200 bg-white/70 pl-4",
                  "hover:border-indigo-300",
                  "focus:border-indigo-500 focus:bg-white",
                  "focus:ring-indigo-100",
                ],
          )}
        />

        {
          <Icon className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors duration-200 peer-focus:text-indigo-600" />
        }
        {inputError && (
          <FiAlertCircle
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-rose-500"
          />
        )}
      </div>
      {inputError && (
        <div
          id={`${id}-error`}
          role="alert"
          className={clsx(
            "flex items-start gap-2.5 rounded-xl",
            "border border-rose-200 border-r-[3px] border-r-rose-500",
            "bg-rose-50/80 px-3.5 py-2.5",
          )}
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />

          <p className="text-xs leading-6 font-medium text-rose-700">
            {inputError}
          </p>
        </div>
      )}
    </div>
  );
};

export default Input;
