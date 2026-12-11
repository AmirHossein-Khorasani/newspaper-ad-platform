import { GrLocationPin } from "react-icons/gr";
import SectionTitle from "./SectionTitle";
import { FaPhone } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div>
      <SectionTitle title={"ارتباط با ما"} borderColor={"border-emerald-500"} />
      <ul className="flex flex-col gap-4 text-sm font-bold">
        <li className="flex items-start gap-2">
          <span className="text-amber-500 text-lg flex-shrink-0 flex items-center justify-center mt-1">
            <GrLocationPin className="text-red-500 text-xl" />
          </span>
          <span
            className="font-medium text-slate-400 leading-relaxed"
            dir="rtl"
          >
            تهران، خیابان پیروزی، بین خیابان اول و دوم نیروی هوایی، پلاک ۲۱۹
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-amber-500 text-lg flex-shrink-0 flex items-center justify-center ">
            <FaPhone className="text-red-500 text-md" />
          </span>
          <span
            className="font-medium text-slate-400 leading-relaxed"
            dir="ltr"
          >
            ۰۲۱ - ۷۷۹۸۹۰۱۵
          </span>
        </li>
      </ul>
    </div>
  );
};

export default ContactUs;
