import { useEffect, useState } from "react";
import PhotoChangingArrows from "./PhotoChangingArrows";
import SmartSystemTitle from "./SmartSystemTitle";

const ChangingPhotos = () => {
  const [photo, setPhoto] = useState(1);
  const nextPhoto = () => {
    let nexPhotoIndex = photo + 1;
    if (nexPhotoIndex > 4) {
      nexPhotoIndex = 1;
    }
    setPhoto(nexPhotoIndex);
  };
  const previousPhoto = () => {
    let previousPhoto = photo - 1;
    if (previousPhoto < 1) {
      previousPhoto = 4;
    }
    setPhoto(previousPhoto);
  };
  useEffect(() => {
    const interVal = setInterval(() => {
      nextPhoto();
    }, 3000);
    return () => {
      clearInterval(interVal);
    };
  }, [photo]);
  return (
    <div className="relative w-full h-[250px] md:h-[380px] rounded-3xl overflow-hidden bg-slate-900 border-2 border-slate-700 group shadow-2xl transition-all duration-700 hover:border-amber-500 hover:shadow-[0_0_40px_rgba(245,158,11,0.2)]">
      <img
        src={`images/image-${photo}.jpg`}
        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
      />
      <PhotoChangingArrows onClick={previousPhoto} path={"M9 5l7 7-7 7"} />
      <PhotoChangingArrows
        onClick={nextPhoto}
        path={"M15 19l-7-7 7-7"}
        isPrevBtn={false}
      />
      <SmartSystemTitle />
    </div>
  );
};

export default ChangingPhotos;
