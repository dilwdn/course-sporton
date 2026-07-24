import Image from "next/image";
import ProductActions from "../../components/product-detail/product-actions";
import priceFormatter from "@/app/utils/price-formatter";
import { getProductById } from "@/app/(landing)/data/products";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const ProductDetail = async ({ params }: Props) => {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-10 md:py-16 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="bg-primary-light rounded-[2rem] p-4 sm:p-8 lg:p-10 flex justify-center items-center shadow-sm">
          <Image
            src={`/images/products/${product.imgUrl}`}
            width={550}
            height={550}
            alt={product.name}
            className="aspect-square object-contain w-full max-w-[480px]"
          />
        </div>

        <div className="w-full py-2 md:py-4">
          <div className="inline-flex items-center rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary mb-4">
            {product.category}
          </div>
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 leading-tight">
            {product.name}
          </h1>
          <p className="leading-8 mb-6 text-gray-600 text-base sm:text-lg">
            {product.description}
          </p>

          <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 mb-6 shadow-sm">
            <h2 className="font-semibold text-lg mb-3">Kenapa pilih produk ini?</h2>
            <ul className="space-y-2 text-gray-600">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-primary shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-primary text-3xl sm:text-[32px] font-semibold mb-8">
            {priceFormatter(product.price)}
          </div>
          <ProductActions product={product} />
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
