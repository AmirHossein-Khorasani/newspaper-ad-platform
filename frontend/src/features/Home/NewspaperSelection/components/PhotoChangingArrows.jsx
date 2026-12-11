import clsx from "clsx";

const PhotoChangingArrows = ({ onClick, path, isPrevBtn = true }) => {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/50 backdrop-blur-md border border-slate-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-amber-500 hover:text-slate-900 hover:border-amber-400 hover:scale-110 z-20 cursor-pointer shadow-xl translate-x-4 group-hover:translate-x-0 ",
        {
          "right-4": isPrevBtn,
          "left-4": !isPrevBtn,
        },
      )}
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d={path}
        ></path>
      </svg>
    </button>
  );
};

export default PhotoChangingArrows;
