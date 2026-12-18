import { CiUser, CiLock } from "react-icons/ci";

const inputs = [
  {
    id: "username",
    label: "شماره تلفن یا ایمیل",
    type: "text",
    placeholder: "شماره تلفن یا ایمیل خود را وارد کنید",
    required: true,
    Icon: CiUser,
  },
  {
    id: "password",
    label: "رمز عبور",
    type: "password",
    placeholder: "رمز عبور خود را وارد کنید",
    required: true,
    Icon: CiLock,
  },
];
export default inputs;
