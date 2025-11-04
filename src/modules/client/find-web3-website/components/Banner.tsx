"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { usePathname } from "next/navigation";

const Banner = () => {
  const pathname = usePathname();
  const easingStandard = [0.39, 0.575, 0.565, 1] as const;

  // Container cho phép animation tuần tự các phần tử con
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 },
    },
  };

  // Animation mượt cho text
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: easingStandard },
    },
  };

  return (
    <section
      key={pathname}
      className="relative w-screen h-[200px] sm:h-[280px] md:h-[380px] lg:h-[480px] xl:h-[540px] overflow-hidden flex items-center"
      style={{ minHeight: 200 }}
    >
      {/* Background Image */}
      <Image
        src="/image/find-web3-website/banner-find-web3.png"
        alt="About Us Banner"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: "center" }}
      />


      {/* Content */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={containerVariants}
        className="relative z-10 w-full  flex flex-col items-center justify-center text-center px-3 sm:px-4 md:px-8 gap-2 sm:gap-3 md:gap-4 lg:gap-6"
      >
        <motion.h1
          variants={fadeInUp}
          className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold px-4 py-3 sm:px-5 sm:py-4 md:px-6 md:py-5 rounded bg-black/40 inline-block"
          style={{
            wordBreak: "break-word",
            lineHeight: "1.2",
          }}
        >
          Find A Web3 Website
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          className="text-white font-poppins text-center max-w-xs sm:max-w-2xl md:max-w-4xl lg:max-w-6xl text-xs sm:text-base  xl:text-xl px-3 sm:px-4 md:px-6 py-1 sm:py-2"
          style={{
            wordBreak: "break-word",
            lineHeight: "1.5",
          }}
        >
          Are you looking for web3 domain websites but need help finding them through conventional search engines? Look no further than &ldquo;Find a web3 domain website on Web3 Hub&rdquo;! Our website provides a comprehensive database of web3 domain websites that you can browse through and find exactly what you&apos;re looking for. From DeFi to NFTs and beyond, you&apos;ll find a wide range of web3 domain websites to explore on our platform.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Banner;
