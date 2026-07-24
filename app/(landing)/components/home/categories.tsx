import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const categoryList = [
  {
    name: "Running",
    imgUrl: "category-running.png",
  },
  {
    name: "Tennis",
    imgUrl: "category-tennis.png",
  },
  {
    name: "Basketball",
    imgUrl: "category-basketball.png",
  },
  {
    name: "Football",
    imgUrl: "category-football.png",
  },
  {
    name: "Badminton",
    imgUrl: "category-badminton.png",
  },
  {
    name: "Swimming",
    imgUrl: "category-swimming.png",
  },
];

const CategoriesSection = () => {
  return (
    <section id="category-section" className="container mx-auto px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-8 sm:mb-10">
        <h2 className="font-bold text-2xl sm:text-3xl">Browse By Categories</h2>
        <Link href="#" className="flex gap-2 text-primary font-medium items-center">
          <span className="self-center">See All Categories</span>
          <FiArrowRight className="self-center" />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8">
        {categoryList.map((category, index) => (
          <div
            className="rounded-2xl bg-gradient-to-br from-[#F1F1F1] to-[#F7F7F7] p-5 sm:p-6 lg:p-7 aspect-square flex items-center justify-center shadow-sm"
            key={index}
          >
            <div className="text-center">
              <Image
                src={`/images/categories/${category.imgUrl}`}
                width={86}
                height={86}
                alt={category.name}
                className="mx-auto mb-4 h-auto w-[70px] sm:w-[82px] lg:w-[86px]"
              />
              <div className="text-primary font-medium text-lg sm:text-xl">
                {category.name}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;
