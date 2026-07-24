"use client";

import {
  FiArrowRight,
  FiChevronDown,
  FiChevronUp,
  FiShoppingBag,
} from "react-icons/fi";
import Button from "../ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/app/(landing)/data/products";

type Props = {
  product: Product;
};

const ProductActions = ({ product }: Props) => {
  const { push } = useRouter();
  const [qty, setQty] = useState(1);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <div className="border border-gray-300 inline-flex w-fit min-w-[96px] rounded-xl overflow-hidden bg-white shadow-sm">
        <div className="aspect-square w-12 sm:w-14 text-lg sm:text-xl font-semibold border-r border-gray-300 flex justify-center items-center bg-gray-50">
          <span>{qty}</span>
        </div>
        <div className="flex flex-col">
          <button
            className="border-b border-gray-300 cursor-pointer h-1/2 aspect-square flex items-center justify-center hover:bg-gray-100"
            onClick={() => setQty(qty + 1)}
          >
            <FiChevronUp />
          </button>
          <button
            className="cursor-pointer h-1/2 aspect-square flex items-center justify-center hover:bg-gray-100"
            onClick={() => setQty(qty > 1 ? qty - 1 : qty)}
          >
            <FiChevronDown />
          </button>
        </div>
      </div>

      <Button className="flex-1 min-h-[52px] justify-center px-4 sm:px-6">
        <FiShoppingBag size={20} />
        Add to Cart
      </Button>

      <Button
        variant="dark"
        className="flex-1 min-h-[52px] justify-center px-4 sm:px-6"
        onClick={() => push(`/checkout?product=${product.id}&qty=${qty}`)}
      >
        Checkout Now
        <FiArrowRight size={20} />
      </Button>
    </div>
  );
};

export default ProductActions;
