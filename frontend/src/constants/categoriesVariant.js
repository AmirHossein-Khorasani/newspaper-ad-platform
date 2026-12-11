import {
  FaBalanceScale,
  FaBuilding,
  FaDove,
  FaFileAlt,
  FaLayerGroup,
} from "react-icons/fa";

export const DEFAULT_VARIANT = {
  border: "border border-slate-700",
  hover:
    "hover:border-amber-400 hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)]",
  Icon: FaLayerGroup,
  textColor: "text-slate-200",
};

const CATEGORIES_VARIANT = {
  Registration: {
    border: "border-2 border-amber-500/40",
    hover:
      "hover:border-amber-500 hover:shadow-[0_10px_30px_rgba(245,158,11,0.2)]",
    Icon: FaBuilding,
    textColor: "text-amber-400",
  },
  Contradiction: {
    border: "border border-slate-700",
    hover:
      "hover:border-blue-400 hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)]",
    Icon: FaBalanceScale,
    textColor: "text-blue-400",
  },
  Emotions: {
    border: "border border-slate-700",
    hover:
      "hover:border-emerald-400 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)]",
    Icon: FaDove,
    textColor: "text-emerald-400",
  },
  Missing: {
    border: "border border-slate-700",
    hover:
      "hover:border-slate-400 hover:shadow-[0_10px_30px_rgba(255,255,255,0.05)]",
    Icon: FaFileAlt,
    textColor: "text-slate-400",
  },
};

export default CATEGORIES_VARIANT;
