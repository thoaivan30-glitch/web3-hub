"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const Web3Browsers = () => {
  const easing = [0.39, 0.575, 0.565, 1] as const;

  // Hiệu ứng tổng thể (chỉ cho nội dung, không ảnh hưởng nền)
  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 },
    },
  };

  // Hiệu ứng cho từng card
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: easing },
    },
  };

  return (
    <section className="w-screen max-w-none bg-black flex items-center justify-center font-poppins overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionVariants}
        className="w-full max-w-6xl mt-10 mb-5"
      >
        <motion.div
          variants={sectionVariants}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 text-center"
        >
          {/* Opera */}
          <motion.div
            variants={cardVariants}
            className="flex flex-col items-center justify-center space-y-3 sm:space-y-4"
          >
            <motion.div
              className="relative flex items-center justify-center bg-white rounded-[17px] w-32 h-8 sm:w-36 sm:h-9 md:w-40 md:h-10 lg:w-44 lg:h-11 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/20"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src="/image/home/opera.png"
                alt="Opera Browser Logo"
                fill
                className="object-contain p-1"
                sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, (max-width: 1024px) 160px, 176px"
                priority
              />
            </motion.div>
            <p className="font-poppins font-medium text-[12px] leading-[150%] text-white/90 max-w-[240px] sm:max-w-[220px] md:max-w-[220px] lg:max-w-[230px] text-center align-middle">
              Unlock the Power of Web3: Install Opera Browser Today to View Web3
              Domain Websites
            </p>
          </motion.div>

          {/* Brave */}
          <motion.div
            variants={cardVariants}
            className="flex flex-col items-center justify-center space-y-3 sm:space-y-4"
          >
            <motion.div
              className="relative flex items-center justify-center bg-white rounded-[17px] w-32 h-8 sm:w-36 sm:h-9 md:w-40 md:h-10 lg:w-44 lg:h-11 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/20"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src="/image/home/brave.jpg"
                alt="Brave Browser Logo"
                fill
                className="object-contain p-1"
                sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, (max-width: 1024px) 160px, 176px"
                priority
              />
            </motion.div>
            <p className="font-poppins font-medium text-[12px] leading-[150%] text-white/90 max-w-[240px] sm:max-w-[220px] md:max-w-[220px] lg:max-w-[230px] text-center align-middle">
              Get Brave: The Fast, Private, and Rewarding Web Browser to View
              Web3 Domain Websites
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Web3Browsers;
