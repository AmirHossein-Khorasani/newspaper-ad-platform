import { IoEarthSharp } from "react-icons/io5";
import { LiaSearchLocationSolid } from "react-icons/lia";

const rates = [
  {
    id: 1,
    to: "#",
    Icon: IoEarthSharp,
    title: "روزنامه‌های کثیرالانتشار",
    desc: "استعلام قیمت و چاپ آگهی در روزنامه‌های معتبر کشوری (اطلاعات، کیهان، ایران و ...)",
    btnTitle: "شروع استعلام و ثبت",
    variant: "primary",
  },
  {
    id: 2,
    to: "#",
    Icon: LiaSearchLocationSolid,
    title: "روزنامه‌های استانی",
    desc: "استعلام قیمت و چاپ آگهی در نشریات محلی تمام استان‌ها (خراسان، اصفهان، شیراز و ...)",
    btnTitle: "مشاهده تعرفه استان‌ها",
    variant: "secondary",
  },
];
export default rates;
