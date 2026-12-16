import { useWatch } from "react-hook-form";
import { FaCheck, FaTimes } from "react-icons/fa";

const PasswordValidation = () => {
  const password = useWatch({
    name: "password",
  });
  const passwordHints = {
    minimumLength: password.length >= 8,
    atLeastOneLowercaseLetter: /[a-z]/.test(password),
    atLeastOneUppercaseLetter: /[A-Z]/.test(password),
    atLeastOneSpecialLetter: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };
  return (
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
        {passwordHints.atLeastOneLowercaseLetter ? (
          <FaCheck className="shrink-0 text-green-500" />
        ) : (
          <FaTimes className="shrink-0 text-red-500" />
        )}
        <span>حداقل یک حرف کوچک انگلیسی داشته باشد.</span>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-500">
        {passwordHints.atLeastOneUppercaseLetter ? (
          <FaCheck className="shrink-0 text-green-500" />
        ) : (
          <FaTimes className="shrink-0 text-red-500" />
        )}
        <span>حداقل یک حرف بزرگ انگلیسی داشته باشد.</span>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-500">
        {passwordHints.atLeastOneSpecialLetter ? (
          <FaCheck className="shrink-0 text-green-500" />
        ) : (
          <FaTimes className="shrink-0 text-red-500" />
        )}
        <span>حداقل یک کاراکتر ویژه مثل @ یا $ داشته باشد.</span>
      </div>
    </div>
  );
};

export default PasswordValidation;
