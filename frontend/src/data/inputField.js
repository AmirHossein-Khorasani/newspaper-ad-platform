const inputs = [
  {
    id: "full_name",
    label: "نام و نام خانوادگی",
    type: "text",
    placeholder: "نام و نام خانوادگی خود را وارد کنید",
    required: true,
  },
  {
    id: "phone",
    label: "شماره موبایل",
    type: "tel",
    placeholder: "شماره موبایل خود را وارد کنید",
    required: true,
  },
  {
    id: "username",
    label: "نام کاربری",
    type: "text",
    placeholder: "نام کاربری خود را وارد کنید",
    required: true,
  },
  {
    id: "email",
    label: "ایمیل",
    type: "email",
    placeholder: "ایمیل خود را وارد کنید",
    required: false,
  },
  {
    id: "password",
    label: "رمز عبور",
    type: "password",
    placeholder: "رمز عبور خود را وارد کنید",
    required: true,
  },
  {
    id: "confirm_password",
    label: "تکرار رمز عبور",
    type: "password",
    placeholder: "رمز عبور خود را مجدداً وارد کنید",
    required: true,
  },
];
export default inputs;
