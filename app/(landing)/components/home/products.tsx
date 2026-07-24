import Image from "next/image";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import priceFormatter from "@/app/utils/price-formatter";
import { productList } from "@/app/(landing)/data/products";

const ProductsSection = () => {
  return (
    <section id="products-section" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <h2 className="font-bold italic text-3xl sm:text-4xl text-center mb-10 sm:mb-12">
        <span className="text-primary">OUR </span>PRODUCTS
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {productList.map((product, index) => (
          <Link
            href={`/product/${product.slug}`}
            key={index}
            className="rounded-xl bg-white p-1.5 duration-300 hover:drop-shadow-xl"
          >
            <div className="relative flex aspect-square w-full items-center justify-center bg-primary-light">
              <Image
                src={`/images/products/${product.imgUrl}`}
                alt={product.name}
                width={300}
                height={300}
                className="aspect-square object-contain"
              />
              <button
                type="button"
                className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-md transition hover:scale-105 sm:bottom-3 sm:right-3 sm:h-10 sm:w-10"
                aria-label="Add product"
              >
                <FiPlus size={18} className="sm:size-6" />
              </button>
            </div>
            <h3 className="mt-4 mb-1.5 text-sm font-medium sm:text-lg">{product.name}</h3>
            <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-gray-500 sm:text-base">{product.category}</div>
              <div className="font-medium text-primary">
                {priceFormatter(product.price)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;
