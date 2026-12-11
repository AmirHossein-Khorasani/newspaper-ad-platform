import { useState } from "react";
import { FaTimes, FaCheck } from "react-icons/fa";

const Input = ({
  id,
  label,
  type,
  placeholder,
  required,
  state,
  onDispatch,
  serverError,
  validationError,
  onFieldChange,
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
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
        {label}

        {required ? (
          <span className="rounded-md bg-red-100 px-2 py-1 text-xs font-medium text-red-600">
            اجباری
          </span>
        ) : (
          <span className="text-xs font-normal text-gray-400">(اختیاری)</span>
        )}
      </label>

      <input
        value={state[id]}
        onChange={(event) => {
          onDispatch({
            type: "UPDATE_FIELD",
            payload: {
              name: id,
              value: event.target.value,
            },
          });
          onFieldChange(id);
          if (id === "password") {
            checkPasswordHints(event.target.value);
          }
        }}
        type={type}
        name={id}
        placeholder={placeholder}
        className="w-full rounded-xl border border-indigo-200 bg-white/70 px-4 py-3.5 text-right text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
      />
      {serverError && (
        <p className="mt-2 text-xs text-red-500">{serverError[0]}</p>
      )}
      {validationError && (
        <p className="mt-2 text-xs text-red-500">{validationError.message}</p>
      )}

      {id === "password" && (
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            {passwordHints.minimumLength ? (
              <FaCheck className="shrink-0 text-green-500" />
            ) : (
              <FaTimes className="shrink-0 text-red-500" />
            )}
            <span>رمز عبور باید حداقل ۸ کاراکتر باشد.</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            {passwordHints.AtLeastOneLowercaseLetter ? (
              <FaCheck className="shrink-0 text-green-500" />
            ) : (
              <FaTimes className="shrink-0 text-red-500" />
            )}
            <span>حداقل یک حرف کوچک انگلیسی داشته باشد.</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            {passwordHints.AtLeastOneUppercaseLetter ? (
              <FaCheck className="shrink-0 text-green-500" />
            ) : (
              <FaTimes className="shrink-0 text-red-500" />
            )}
            <span>حداقل یک حرف بزرگ انگلیسی داشته باشد.</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            {passwordHints.AtLeastOneSpecialLetter ? (
              <FaCheck className="shrink-0 text-green-500" />
            ) : (
              <FaTimes className="shrink-0 text-red-500" />
            )}
            <span>حداقل یک کاراکتر ویژه مثل @ یا $ داشته باشد.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Input;
