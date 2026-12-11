import { ScaleLoader } from "react-spinners";

const PageLoader = ({ text = "در حال بارگذاری..." }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-950">
      <ScaleLoader
        color="#f59e0b"
        height={35}
        width={4}
        radius={2}
        margin={3}
      />
      <p className="text-slate-400 text-sm font-medium">{text}</p>
    </div>
  );
};

export default PageLoader;
