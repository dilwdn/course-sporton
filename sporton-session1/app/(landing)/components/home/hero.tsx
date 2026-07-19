import { FiFastForward } from "react-icons/fi";
import Button from "../ui/button";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 xl:px-12"
    >
      <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center lg:flex-row lg:items-center">
        <div className="relative z-10 w-full lg:w-[55%]">
          <Image
            src="/images/img-basketball.png"
            width={432}
            height={423}
            alt="image sporton"
            className="absolute left-0 -top-30 hidden grayscale lg:block"
          />
          <div className="relative max-w-2xl">
            <div className="text-primary italic">Friday Sale, 50%</div>
            <h1 className="mt-3 bg-gradient-to-b from-black to-[#979797] bg-clip-text text-[clamp(2.5rem,5vw,5.9rem)] font-extrabold italic leading-[0.95] text-transparent">
              WEAR YOUR <br /> TOP-QUALITY <br /> SPORTSWEAR
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-loose sm:text-base">
              Engineered for endurance and designed for speed. Experience gear
              that moves as fast as you do. Premium fabrics. Unmatched comfort.
              Limitless motion.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button>
                Explore More <FiFastForward />
              </Button>
              <Button variant="ghost">
                Watch Video{" "}
                <Image
                  src="/images/icon-play-video.svg"
                  alt="icon playvideo"
                  width={29}
                  height={29}
                />
              </Button>
            </div>
          </div>
        </div>

        <div className="relative mt-12 w-full lg:mt-0 lg:w-[45%] lg:pl-8 xl:pl-12">
          <Image
            src="/images/img-hero.png"
            width={700}
            height={950}
            alt="image sporton hero"
            className="mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:ml-auto lg:max-w-[520px]"
          />
        </div>
      </div>

      <Image
        src="/images/img-ornament-hero.svg"
        width={420}
        height={420}
        alt="image sporton"
        className="absolute right-[-280px] top-[50%] hidden -translate-y-1/2 opacity-90 xl:block"
      />
    </section>
  );
};

export default HeroSection;
