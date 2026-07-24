"use client";

import Image from "next/image";
import Link from "next/link";
import { FiSearch, FiShoppingBag } from "react-icons/fi";
import CartPopup from "../ui/cart-popup";
import { useState } from "react";

const Header = () => {
  const [isCartPopupOpen, setIsCartPopupOpen] = useState(false);

  return (
    <header className="border-b border-gray-100/80">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-7">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.svg"
            alt="sporton logo"
            width={127}
            height={30}
            className="h-auto w-[100px] sm:w-[120px] lg:w-[127px]"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-10 text-sm font-medium lg:text-base">
          <Link
            href="#"
            className="relative after:content-[''] after:block after:bg-primary after:rounded-full after:h-[3px] after:w-1/2 after:absolute after:left-1/2 after:-translate-x-1/2 after:translate-y-1"
          >
            Home
          </Link>
          <Link href="#">Category</Link>
          <Link href="#">Explore Products</Link>
        </nav>

        <div className="relative flex items-center gap-4 sm:gap-6 lg:gap-10">
          <button type="button" className="cursor-pointer p-1" aria-label="Search">
            <FiSearch size={22} className="sm:h-6 sm:w-6" />
          </button>
          <button
            type="button"
            className="relative cursor-pointer p-1"
            onClick={() => setIsCartPopupOpen(!isCartPopupOpen)}
            aria-label="Open cart"
          >
            <FiShoppingBag size={22} className="sm:h-6 sm:w-6" />
            <div className="bg-primary absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full text-[10px] leading-3 text-white">
              3
            </div>
          </button>
          {isCartPopupOpen && <CartPopup />}
        </div>
      </div>
    </header>
  );
};

export default Header;
