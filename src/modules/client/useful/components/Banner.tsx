"use client";

import Image from "next/image";
import { OptimizedMotionDiv, OptimizedMotionH1, OptimizedMotionP, OptimizedMotionButton } from "@/common/components/OptimizedMotion";
import type { Variants } from "motion/react";
import { usePathname } from "next/navigation";

const Banner = () => {
  const pathname = usePathname();
  const easingStandard = [0.39, 0.575, 0.565, 1] as const;

  // Container cho phép animation tuần tự các phần tử con - tối ưu
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.08 }, // Giảm từ 0.12 xuống 0.08
    },
  };

  // Animation mượt cho text - tối ưu
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 }, // Giảm từ 30 xuống 20
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: easingStandard }, // Giảm từ 0.7 xuống 0.4
    },
  };

        return (
    <section
      key={pathname}
      className="relative w-screen overflow-hidden flex items-center min-h-[350px] sm:min-h-[450px] md:min-h-[600px] lg:min-h-0"
    >
            {/* Background Image - Desktop (lg+) */}
      <Image
        src="/image/useful/banner-useful.png"
        alt="Useful Banner"
        width={1920}
        height={800}
        priority
        quality={100}
        sizes="(max-width: 1024px) 100vw, 100vw"
        className="hidden lg:block w-full h-auto"
        style={{ display: 'block' }}
      />
      
      {/* Background Image - Mobile & Tablet - with object-cover for better view */}
      <div className="lg:hidden absolute inset-0 w-full h-full">
        <Image
          src="/image/useful/banner-useful.png"
          alt="Useful Banner"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: 'center center' }}
        />
      </div>


                  {/* Content */}
      <OptimizedMotionDiv
        initial="hidden"
        animate="show"
        variants={containerVariants}
        className="absolute inset-0 z-10 w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8 lg:px-12 max-w-5xl mx-auto"
      >
                {/* Main Title */}
        <OptimizedMotionH1
          variants={fadeInUp}
          className="text-white text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight md:leading-none"
        >
          Explore the{" "}
          <span className="bg-gradient-to-r from-[#F3ACFF] to-[#1E77B8] bg-clip-text text-transparent">
            Decentralized
          </span>
          <br />
          Future
        </OptimizedMotionH1>

                {/* Description */}
        <OptimizedMotionP
          variants={fadeInUp}
          className="text-white/90 text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl max-w-xs xs:max-w-md sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mb-4 sm:mb-6 md:mb-8 px-2 leading-relaxed"
        >
          Welcome to Useful, your gateway to the world of Web3. Here, we curate and analyze groundbreaking services and applications, helping you understand the trends and harness the power of decentralized technology.
        </OptimizedMotionP>

                {/* CTA Button */}
        <OptimizedMotionButton
          variants={fadeInUp}
          className="bg-gradient-to-r from-[#DE631F] to-[#B72096B0] hover:from-orange-600 hover:to-pink-600 active:scale-95 text-white font-semibold px-5 xs:px-6 sm:px-8 md:px-10 py-2.5 xs:py-3 sm:py-4 rounded-lg text-xs xs:text-sm sm:text-base md:text-lg transition-all duration-300 shadow-lg hover:shadow-xl md:hover:scale-105 touch-manipulation"
        >
          Start Exploring
        </OptimizedMotionButton>
      </OptimizedMotionDiv>
    </section>
  );
};

export default Banner;
