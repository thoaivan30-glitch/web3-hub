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
        src="/image/list/banner-list.png"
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
        className="relative z-10 w-full flex items-center justify-center text-center px-2 sm:px-4 md:px-8"
      >
        <div className="flex flex-col items-center gap-2">
          <motion.h1
            variants={fadeInUp}
            className="text-white text-[1.5rem] xs:text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold px-3 py-2 sm:py-3 md:py-4 rounded bg-black/40 inline-block max-w-full"
            style={{
              wordBreak: "break-word",
              lineHeight: "1.2",
              padding: "20px 250px 20px 250px",
            }}
          >
            List
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-white text-sm sm:text-base font-poppins md:text-lg lg:text-xl px-4 py-2"
          >
            List of transactions, list of digital assets (NFTs)
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};

export default Banner;
