import ChangingPhotos from "./components/ChangingPhotos";
import NewspaperRatePlan from "./components/NewspaperRatePlan";

const NewspaperSelection = () => {
  return (
    <>
      <ChangingPhotos />

      <section className="max-w-4xl mx-auto px-4 -mt-6 md:-mt-10 relative z-30">
        <NewspaperRatePlan />
      </section>
    </>
  );
};

export default NewspaperSelection;
