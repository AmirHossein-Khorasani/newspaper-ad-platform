import z from "zod";

const loginSchema = z.object({
  username: z
    .string()
    .min(1, "این فیلد نمی‌تواند خالی باشد")
    .refine(
      (val) => {
        const isEmail = /^[a-zA-Z]/.test(val);
        const isPhone = val.startsWith("0");

        if (isPhone) {
          const phoneRegex = /^09\d{9}$/;
          return phoneRegex.test(val);
        }
        if (isEmail) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(val);
        }

        return false;
      },
      {
        message:
          "لطفاً یک ایمیل معتبر یا شماره موبایل صحیح (با 0 شروع شود و ۱۱ رقم باشد) وارد کنید",
      },
    ),

  password: z.string().min(8, "رمز عبور نباید کمتر از 8 کاراکتر باشد"),
});

export default loginSchema;
