import { useState } from "react";
import { FiAlertCircle } from "react-icons/fi";
import clsx from "clsx";
import PasswordValidation from "./PasswordValidation";

const Input = ({
  id,
  label,
  type,
  placeholder,
  required,
  register,
  inputError,
}) => {
  const [passwordHints, setPasswordHints] = useState({
    minimumLength: false,
    AtLeastOneLowercaseLetter: false,
    AtLeastOneUppercaseLetter: false,
    AtLeastOneSpecialLetter: false,
  });

  const checkPasswordHints = (value) => {
    setPasswordHints({
      minimumLength: value.length >= 8,
      AtLeastOneLowercaseLetter: /[a-z]/.test(value),
      AtLeastOneUppercaseLetter: /[A-Z]/.test(value),
      AtLeastOneSpecialLetter: /[!@#$%^&*(),.?":{}|<>]/.test(value),
    });
  };

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-sm font-semibold text-gray-700"
      >
        {label}

        <span
          className={clsx(
            "rounded-md border px-2 py-0.5 text-[11px] font-medium",
            required
              ? "border-rose-100 bg-rose-50 text-rose-600"
              : "border-gray-200 bg-gray-50 text-gray-500",
          )}
        >
          {required ? "اجباری" : "اختیاری"}
        </span>
      </label>

      <div className="relative">
        <input
          {...register(id, {
            onChange: (event) => {
              if (id === "password") {
                checkPasswordHints(event.target.value);
              }
            },
          })}
          id={id}
          type={type}
          placeholder={placeholder}
          aria-invalid={!!inputError}
          aria-describedby={inputError ? `${id}-error` : undefined}
          aria-required={required}
          className={clsx(
            "w-full rounded-xl border py-3.5 pr-4 text-right text-sm",
            "text-gray-800 placeholder:text-gray-400",
            "outline-none transition-all duration-200",
            "focus:ring-4",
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

      {id === "password" && (
        <PasswordValidation passwordHints={passwordHints} />
      )}
    </div>
  );
};

export default Input;
