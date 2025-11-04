"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { usePathname } from "next/navigation";

const ContactIntroSection = () => {
  const pathname = usePathname();
  const easingStandard = [0.39, 0.575, 0.565, 1] as const;

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easingStandard },
    },
  };

  return (
    <section
      key={pathname}
      className="relative w-screen min-h-[360px] sm:min-h-[440px] md:min-h-[500px] lg:min-h-[532px] overflow-hidden flex items-center justify-center text-center px-4 sm:px-8 md:px-16"
    >
      {/* Background */}
      <Image
        src="/image/FAQs/banner-faqs.png"
        alt="Contact Background"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover object-center"
      />


      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3, margin: "-40px 0px -40px 0px" }}
        variants={fadeInUp}
        className="relative z-10 w-full max-w-4xl px-2 sm:px-4 text-white"
      >
        <h1 className="font-bold font-poppins text-2xl sm:text-3xl md:text-4xl lg:text-[46px] mb-4">
          Contact Web3 Hub
        </h1>

        <p className="text-base sm:text-lg md:text-2xl text-gray-200 mb-4 sm:mb-6 font-medium">
          Our Contact Us page is the best way to reach out to us.
        </p>

        <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed mb-5 sm:mb-6 max-w-3xl mx-auto">
          Have questions, comments, or suggestions? Whether you want to learn more about Web3 Hub, 
          give us feedback, or touch base with us, we are eager to connect with the entire Web3 community. 
          Just use the form below and send us a message. We&apos;ll get back to you as soon as we can.
        </p>

        <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-3">
          We look forward to hearing from you!
        </p>

        <p className="text-sm sm:text-base md:text-lg text-gray-300">
          Best regards, <br />
          <span className="font-bold text-white">Web3 Hub</span>
        </p>
      </motion.div>
    </section>
  );
};

export default ContactIntroSection;
