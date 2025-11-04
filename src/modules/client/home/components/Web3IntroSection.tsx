"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FeatureCard from "@/modules/client/common/components/FeatureCard";
import type { Variants } from "framer-motion";

const Web3IntroSection = () => {
  const easing = [0.39, 0.575, 0.565, 1] as const;
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 },
    },
  };
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easing } },
  };
  const slideLeft: Variants = {
    hidden: { opacity: 0, x: -24, scale: 0.98 },
    show: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.8, ease: easing },
    },
  };
  const slideUpCard: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: easing },
    },
  };

  const dapps = [
    {
      title: "Game Trade Market",
      description:
        "It is the no. 1 ranking dapp in the category of marketplaces where users can buy and sell game items for cryptocurrency. It supports games with the blockchains: Polygon,",
      image: "/image/home/post-1.png",
    },
    {
      title: "DeFi Nexus",
      description:
        "A decentralized finance hub that allows users to stake, lend, and earn rewards directly from their wallets.Supports multi-chain assets (Ethereum, Polygon, Arbitrum). Transparent smart contracts, audited by CertiK and Real-time analytics and yield tracking dashboard.",
      image: "/image/home/post-2.png",
    },
    {
      title: "MetaSocial Hub",
      description:
        "A next-generation social platform for creators in the metaverse. Build your 3D profile and earn tokens for engagement. Integrated NFT profile pictures and social tipping. Built on the Pioneer Chain for low-gas interaction.",
      image: "/image/home/post-3.png",
    },
    {
      title: "AI Vault",
      description:
        "An AI-powered Dapp that stores and verifies digital content authenticity on-chain. Detects AI-generated media with blockchain verification. Perfect for digital artists, photographers, and researchers.Secured by decentralized storage (IPFS + Pioneer Chain).",
      image: "/image/home/post-4.png",
    },
    {
      title: "Wallet",
      description:
        "A secure multi-chain wallet designed for seamless connection across all Web3 platforms and Dapps Supports major blockchains: Pioneer Chain, Ethereum, BNB Chain, and Polygon. Built-in Dapp Browser and NFT viewer.Advanced AI security system detects suspicious smart contracts before transactions. Available on mobile and desktop, ensuring complete control of your digital assets anywhere.",
      image: "/image/home/post-5.png",
    },
  ];

  return (
    <section className="relative w-screen max-w-none min-h-screen flex flex-col overflow-hidden">
      {/* ✅ Background Image luôn hiển thị (không bị animate) */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/image/home/Web3IntroSection.png"
          alt="Web3 Background"
          fill
          priority
          sizes="100vw"
          quality={100}
          className="w-full h-full object-cover"
          style={{
            pointerEvents: "none",
            objectPosition: "center top",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 md:hidden" />
      </div>

      {/* ✅ Nội dung có animation */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12"
      >
        {/* Title */}
        <div className="text-center pt-12 sm:pt-16 md:pt-14 mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <motion.h2
            variants={fadeUp}
            className="font-roboto font-medium text-[22px] sm:text-2xl md:text-2xl lg:text-[36px] xl:text-[44px] leading-snug sm:leading-tight text-[#D9D9D9] mb-2 sm:mb-3 md:mb-4 px-2"
          >
            Are you familiar with the concept of a
          </motion.h2>

          <motion.h2
            variants={fadeUp}
            className="font-medium text-[28px] sm:text-3xl md:text-3xl lg:text-[52px] xl:text-[64px] leading-snug sm:leading-tight text-white px-2"
          >
            <span className="font-work-sans font-light text-[20px] sm:text-xl md:text-xl lg:text-[30px] xl:text-[42px]">
              &ldquo;
            </span>
            <span className="bg-gradient-to-r from-[#F6AB66] via-[#5DDF82] to-[#24ADD7] bg-clip-text text-transparent">
              Web3 Website
            </span>
            <span className="font-work-sans font-light text-[20px] sm:text-xl md:text-xl lg:text-[30px] xl:text-[42px]">
              &rdquo;?
            </span>
          </motion.h2>
        </div>

        {/* Image + Text Card */}
        <motion.div
          variants={container}
          className="relative flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-10 sm:mb-14 md:mb-16 lg:mb-20"
        >
          {/* Left: Image */}
          <motion.div variants={slideLeft} className="w-full lg:w-1/2 px-2 sm:px-0">
            <div className="relative group">
              <Image
                src="/image/home/section-1.png"
                alt="Web3 Concept Illustration"
                width={620}
                height={494}
                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </motion.div>

          {/* Right: Text Card */}
          <motion.div
            variants={slideUpCard}
            className="w-full lg:w-1/2 bg-[#0C1033]/95 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-3xl border border-[#05C3FF] p-5 sm:p-6 md:p-7 lg:p-8 shadow-[0_0_35px_rgba(5,195,255,0.15)] sm:shadow-[0_0_45px_rgba(5,195,255,0.15)] lg:-ml-24 relative z-10 group hover:shadow-[0_0_60px_rgba(5,195,255,0.25)] hover:border-[#05C3FF]/60 mx-2 sm:mx-0"
          >
            <p
              className="text-gray-200 font-roboto my-6 sm:my-10 md:my-12 lg:my-14 text-xs sm:text-sm md:text-base leading-relaxed"
              style={{ lineHeight: "1.92" }}
            >
              &ldquo;Web3&rdquo; is a term used to describe the decentralized, transparent,
              and community-driven internet that is envisioned for the future.
              Web3 domains are an emerging technology that provides a
              decentralized alternative to traditional web hosting. Web3 domains
              have the potential to be used as a means of receiving cryptocurrency
              payments and may also offer investment opportunities due to their
              increasing popularity.
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom Center Image */}
        <motion.div
          variants={fadeUp}
          className="flex justify-center mb-10 sm:mb-12 md:mb-14 lg:mb-16 px-2 sm:px-0"
        >
          <div className="relative group w-full max-w-[340px] sm:max-w-md md:max-w-lg lg:max-w-2xl">
            <Image
              src="/image/home/section-2.jpg"
              alt="Web3 Bottom Illustration"
              width={640}
              height={466}
              className="rounded-xl sm:rounded-2xl md:rounded-[20px] object-cover w-full h-auto transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-[20px] bg-gradient-to-t from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </motion.div>

        {/* Dapps header */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between mb-3 px-2 sm:px-4 md:px-0">
            <h2 className="text-[#D9D9D9] text-sm sm:text-base md:text-lg font-bold tracking-tight">
              Latest Web3 App / Dapps
            </h2>
            <a
              href="#"
              className="text-[#1A88EC] hover:text-sky-300 text-xs sm:text-sm font-medium transition-colors duration-300 hover:underline"
            >
              See all
            </a>
          </div>
          <div className="h-[2px] sm:h-[2.5px] md:h-[3px] w-full bg-[#113967] opacity-70 mx-auto rounded-full" />
        </div>

        {/* Dapps Cards */}
        <div
          className="relative pb-8 sm:pb-10 md:pb-12 pt-4 mb-16 sm:pt-5"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(5, 195, 255, 0.3) transparent",
          }}
        >
          <div className="flex gap-3 sm:gap-4 md:gap-5 lg:gap-6 overflow-x-auto px-2 sm:px-4 md:px-0 scrollbar-hide lg:justify-center snap-x snap-mandatory touch-pan-x">
            {dapps.map((card, idx) => (
              <FeatureCard
                key={idx}
                title={card.title}
                description={card.description}
                image={card.image}
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Web3IntroSection;
