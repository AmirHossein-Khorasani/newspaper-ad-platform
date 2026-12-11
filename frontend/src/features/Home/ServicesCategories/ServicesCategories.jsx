import Categorie from "./components/Categorie";

const ServicesCategories = ({ categories }) => {
  return (
    <>
      <div className="mt-24 mb-10 text-center">
        <h2 className="text-3xl font-black text-white">خدمات و دسته‌بندی‌ها</h2>
        <div className="w-20 h-1.5 bg-amber-500 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-right">
        {categories?.map((categorie) => (
          <Categorie key={categorie.id} {...categorie} />
        ))}
      </div>
    </>
  );
};

export default ServicesCategories;
