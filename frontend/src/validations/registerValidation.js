import z from "zod";
const registerSchema = z
  .object({
    full_name: z
      .string()
      .min(3, "نام و نام خانوادگی نباید کمتر از 3 حرف باشد "),
    username: z.string().min(3, "نام کاربری نباید کمتر از 3 حرف باشد  "),
    phone: z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
    email: z.string().email("ایمیل معتبر نیست").or(z.literal("")),
    password: z
      .string()
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
      .regex(/[a-z]/, "رمز عبور باید حداقل شامل یک حرف کوچک انگلیسی باشد")
      .regex(/[A-Z]/, "رمز عبور باید حداقل شامل یک حرف بزرگ انگلیسی باشد")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "رمز عبور باید حداقل شامل یک کاراکتر ویژه مثل @ یا $ باشد",
      ),
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "رمز عبور و تکرار آن یکسان نیستند",
    path: ["confirm_password"],
  });
export default registerSchema;
