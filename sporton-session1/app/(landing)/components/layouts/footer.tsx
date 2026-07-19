import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-20 bg-dark-alternate px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:justify-between lg:gap-12">
        <div className="max-w-[320px]">
          <Image
            src="/images/logo-footer.svg"
            alt="logo sporton footer"
            width={187}
            height={44}
          />
          <p className="mt-8 leading-7 text-sm text-white/80 sm:text-base">
            Engineered for endurance and designed for speed. Experience gear
            that moves as fast as you do.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:min-w-[420px] lg:justify-end">
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              Explore
            </h3>
            <div className="flex flex-col gap-3 text-sm text-white/80">
              <Link href="#" className="transition hover:text-white">
                Home
              </Link>
              <Link href="#" className="transition hover:text-white">
                Categories
              </Link>
              <Link href="#" className="transition hover:text-white">
                Products
              </Link>
              <Link href="#" className="transition hover:text-white">
                About Us
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              Follow Us
            </h3>
            <div className="flex flex-col gap-3 text-sm text-white/80">
              <Link href="#" className="transition hover:text-white">
                Instagram
              </Link>
              <Link href="#" className="transition hover:text-white">
                Facebook
              </Link>
              <Link href="#" className="transition hover:text-white">
                TikTok
              </Link>
              <Link href="#" className="transition hover:text-white">
                YouTube
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-t-white/15 pt-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-white/70 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:w-[320px]">SportsOn © 2025 All Rights Reserved.</div>

          <div className="grid gap-2 sm:grid-cols-2 lg:min-w-[420px] lg:justify-end lg:gap-6">
            <Link href="#" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="transition hover:text-white">
              Terms Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
