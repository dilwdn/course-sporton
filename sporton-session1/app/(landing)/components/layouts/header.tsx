import Image from "next/image";
import Link from "next/link";
import { FiSearch, FiShoppingBag } from "react-icons/fi";

const Header = () => {
  return (
    <header className="px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <Image
          src="/images/logo.svg"
          alt="sporton logo"
          width={127}
          height={30}
        />
        <nav className="hidden items-center gap-6 font-medium md:flex lg:gap-24">
          <Link
            href="#"
            className="relative after:absolute after:left-1/2 after:block after:h-[3px] after:w-1/2 after:-translate-x-1/2 after:translate-y-1 after:rounded-full after:bg-primary after:content-['']"
          >
            Home
          </Link>
          <Link href="#">Category</Link>
          <Link href="#">Explore Products</Link>
        </nav>
        <div className="flex items-center gap-6 sm:gap-10">
          <FiSearch size={24} />
          <div className="relative">
            <FiShoppingBag size={24} />
            <div className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-primary text-center text-[10px] text-white">
              3
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
