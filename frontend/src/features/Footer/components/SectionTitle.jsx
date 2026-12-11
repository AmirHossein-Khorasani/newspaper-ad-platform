import clsx from "clsx";

const SectionTitle = ({ title, borderColor }) => {
  return (
    <h4
      className={clsx(
        "text-xl font-black text-white mb-5 border-b-2 pb-2 inline-block",
        borderColor,
      )}
    >
      {title}
    </h4>
  );
};

export default SectionTitle;
