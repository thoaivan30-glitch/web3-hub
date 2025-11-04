"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FeatureCard from "@/modules/client/common/components/FeatureCard";
import type { Variants } from "framer-motion";
import LatestWeb3Game from "./LatestWeb3Game";

const Web3AppListSection = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 },
    },
  };

  const dapps = [
    {
      title: "Blockchain - Complete Blockchain Course for Beginners",
      description:
        "It is the no. 1 ranking dapp in the category of marketplaces where users can buy and sell game items for",
    },
    {
      title: "Mastering DeFi & Web3 Finance",
      description:
        "A practical course focused on decentralized finance systems and how to interact with them securely. Covers DEXs, staking, yield farming, and liquidity pools. Build your own DeFi dashboard and simulate transactions on testnets. Includes certification of completion verified on Pioneer Chain.",
    },
    {
      title: "NFT & Digital Art Creation Course",
      description:
        "A creative program for artists who want to enter the NFT world. Learn how to mint, sell, and promote NFT artworks. Includes tutorials for OpenSea, Rarible, and Pioneer NFT Marketplace. Bonus: How to integrate AI tools for generative digital art.",
    },
    {
      title: "Smart Contract Development Bootcamp",
      description:
        "A technical deep dive for developers aiming to master blockchain programming. Learn Solidity, Rust, and Move from industry experts. Deploy and test contracts on Ethereum, Solana, and Pioneer Chain. Includes security practices, gas optimization, and audit techniques.",
    },
    {
      title: "Web3 Career Accelerator",
      description:
        "A professional roadmap for anyone wanting to build a career in Web3. Learn community management, tokenomics, DAO governance, and marketing. Access mentorship sessions from top blockchain startups. Build your portfolio with live projects and job placement support.",
    },
  ];

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      className="relative w-screen max-w-none min-h-screen flex flex-col"
    >
      {/* Background Image - giữ full khi cuộn */}
      <div className="absolute inset-0 -z-10 bg-fixed">
        <Image
          src="/image/home/Web3IntroSection-2.jpg"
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
        {/* Gradient overlay for readability on mobile */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 md:hidden" />
      </div>

      {/* Main Content */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="w-full mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between mb-3 px-2 sm:px-4 md:px-0">
            <h2 className="text-[#D9D9D9]  text-sm sm:text-base md:text-lg font-bold tracking-tight">
              Latest Web3 Courses
            </h2>
            <a
              href="#"
              className="text-[#1A88EC] hover:text-sky-300 text-xs sm:text-sm font-medium transition-colors duration-300 hover:underline"
            >
              See all
            </a>
          </div>
          <div className="h-[2px] sm:h-[2.5px] md:h-[3px]  bg-[#113967] opacity-70 mx-auto rounded-full" />
        </div>

        {/* Dapp Cards */}
        <div
          className="relative mb-20 pb-8 sm:pb-10 md:pb-12 pt-4 sm:pt-5"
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
                delay={idx * 0.08}
              />
            ))}
          </div>

          {/* Scroll indicator for mobile */}
          <div className="flex justify-center mt-4 gap-1.5 lg:hidden">
            {dapps.map((_, idx) => (
              <div
                key={idx}
                className="w-1.5 h-1.5 rounded-full bg-[#05C3FF]/30"
              />
            ))}
          </div>
        </div>

        {/* Bottom Center Image */}
        <div className="w-full flex justify-center">
          <div className="relative group w-full max-w-[340px] sm:max-w-md md:max-w-lg lg:max-w-2xl">
            <Image
              src="/image/home/section-3.png"
              alt="Web3 Bottom Illustration"
              width={640}
              height={466}
              className="rounded-xl sm:rounded-2xl md:rounded-[20px] object-cover w-full h-auto transition-transform duration-500 group-hover:scale-105 mix-blend-plus-lighter opacity-95"
              style={{
                mixBlendMode: "plus-lighter",
                opacity: 0.95,
              }}
            />
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-[20px] bg-gradient-to-t from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>
      </div>

      {/* Latest Web3 Game Section */}
      <LatestWeb3Game />

      {/* Custom scrollbar + fade text */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .description-fade {
          -webkit-mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
          mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
        }

        @media (min-width: 1024px) {
          .scrollbar-hide {
            scrollbar-width: thin;
            scrollbar-color: rgba(5, 195, 255, 0.3) transparent;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: block;
            height: 6px;
          }
          .scrollbar-hide::-webkit-scrollbar-track {
            background: transparent;
          }
          .scrollbar-hide::-webkit-scrollbar-thumb {
            background-color: rgba(5, 195, 255, 0.3);
            border-radius: 3px;
          }
          .scrollbar-hide::-webkit-scrollbar-thumb:hover {
            background-color: rgba(5, 195, 255, 0.5);
          }
        }
      `}</style>
    </motion.section>
  );
};

export default Web3AppListSection;
