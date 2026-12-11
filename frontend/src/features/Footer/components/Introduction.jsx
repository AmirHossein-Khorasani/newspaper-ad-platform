import SectionTitle from "./SectionTitle";

const Introduction = () => {
  return (
    <div>
      <SectionTitle title={"شرکت فلان"} borderColor={"border-amber-500"} />
      <p className="text-slate-500 font-medium text-sm leading-loose mt-2">
        سامانه هوشمند و یکپارچه پذیرش و چاپ انواع آگهی‌های تجاری، حقوقی و ثبتی
        در معتبرترین روزنامه‌های کثیرالانتشار و استانی سراسر کشور با پشتیبانی ۲۴
        ساعته.
      </p>
    </div>
  );
};

export default Introduction;
