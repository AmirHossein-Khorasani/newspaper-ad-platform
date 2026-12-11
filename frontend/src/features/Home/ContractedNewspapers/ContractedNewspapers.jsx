import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls } from "motion/react";
import NewspapersCard from "./components/NewspapersCard";

const ContractedNewspapers = ({ newspapers = [] }) => {
  const cardRef = useRef(null);
  const [step, setStep] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const controls = useAnimationControls();

  useEffect(() => {
    const updateStep = () => {
      if (cardRef.current) {
        setStep(cardRef.current.offsetWidth + 16);
      }
    };

    updateStep();
    window.addEventListener("resize", updateStep);

    return () => window.removeEventListener("resize", updateStep);
  }, []);

  useEffect(() => {
    if (!newspapers.length || !step) return;

    const timer = setTimeout(async () => {
      setIsAnimating(true);

      await controls.start({
        x: -step,
        transition: {
          duration: 0.6,
          ease: "easeInOut",
        },
      });

      // تغییر روزنامه‌ها بعد از پایان حرکت
      setStartIndex((prev) => (prev + 1) % newspapers.length);

      // برگرداندن نوار بدون انیمیشن
      controls.set({ x: 0 });

      setIsAnimating(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [startIndex, step, newspapers.length, controls]);

  const visibleNewspapers = Array.from(
    { length: Math.min(7, newspapers.length) },
    (_, i) => newspapers[(startIndex + i) % newspapers.length],
  );

  return (
    <div className="mt-20 mb-8 border-t border-slate-800 pt-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
        <div className="text-center md:text-right">
          <h2 className="text-2xl font-black text-white">
            روزنامه‌های طرف قرارداد
          </h2>
          <p className="text-sm text-slate-400 mt-1 font-medium">
            بیشترین پذیرش آگهی‌های مجامع و مزایده
          </p>
        </div>
      </div>

      <div className="overflow-hidden w-full">
        <motion.div className="flex gap-4" animate={controls}>
          {visibleNewspapers.map((paper, index) => (
            <div
              key={`${paper.id}-${startIndex}-${index}`}
              ref={index === 0 ? cardRef : null}
              className="shrink-0"
              style={{
                flex: "0 0 calc((100% - 5rem) / 6)",
              }}
            >
              <NewspapersCard {...paper} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ContractedNewspapers;
