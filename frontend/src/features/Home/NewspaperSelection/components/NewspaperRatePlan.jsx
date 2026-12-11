import rates from "../../../../data/ratePlans";
import RatePlan from "./RatePlan";

const NewspaperRatePlan = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {rates.map((rate) => {
        return <RatePlan key={rate.id} {...rate} />;
      })}
    </div>
  );
};

export default NewspaperRatePlan;
