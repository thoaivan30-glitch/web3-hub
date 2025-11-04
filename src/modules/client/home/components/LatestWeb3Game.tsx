"use client";

import { motion } from "framer-motion";
import FeatureCard from "@/modules/client/common/components/FeatureCard";
import type { Variants } from "framer-motion";

const LatestWeb3Game = () => {
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { when: "beforeChildren", staggerChildren: 0.12 },
        },
    };

    const dapps = [
        {
            title: "Sorare",
            description:
                "It is the no. 1 ranking dapp in the category of marketplaces where users can buy and sell game items for cryptocurrency. It supports games with the blockchains: Polygon,",
        },
        {
            title: "Axie Infinity",
            description:
                "A globally recognized play-to-earn game that blends digital pets with blockchain-powered economies. Breed, battle, and trade your Axies to earn tokens. Built on Ronin and Ethereum networks. Features a sustainable ecosystem with staking and land gameplay.",
        },
        {
            title: "The Sandbox",
            description:
                "A community-driven metaverse where players can create, own, and monetize gaming experiences using NFTs. Design 3D worlds and mini-games with VoxEdit and Game Maker tools. Native token SAND powers all in-game transactions. Supported by partnerships with top brands and artists.",
        },
        {
            title: "Star Atlas",
            description:
                "A next-generation space exploration game built on Solana blockchain, offering AAA-quality visuals. Explore galaxies, mine resources, and command starships. Trade NFTs representing ships, equipment, and land plots. Participate in DAO-driven faction wars and governance.",
        },
        {
            title: "Illuvium",
            description:
                "An open-world RPG where players hunt and capture creatures called Illuvials as NFTs. Powered by Immutable X (Layer 2 Ethereum) for gas-free transactions. Combines DeFi staking mechanics with immersive gameplay. Players can trade Illuvials, armor, and weapons on the in-game marketplace.",
        },
    ];

    return (
        <motion.section
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
        >
            {/* Main Content */}
            <div className="flex-1 mt-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12 flex flex-col items-center">
                {/* Latest Dapps Header - Better mobile alignment */}
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
                    <div className="flex items-center justify-between mb-3 px-2 sm:px-4 md:px-0">
                        <h2 className="text-[#D9D9D9] text-sm sm:text-base md:text-lg font-bold tracking-tight">
                            Latest Web3 Game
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
                {/* Dapps Cards - Centered horizontally with scroll for mobile/tablet */}
                <div
                    className="relative mb-20 pb-8 sm:pb-10 md:pb-12 pt-4 sm:pt-5 w-full flex flex-col items-center"
                    style={{
                        // Custom scrollbar styling
                        scrollbarWidth: 'thin',
                        scrollbarColor: 'rgba(5, 195, 255, 0.3) transparent'
                    }}
                >
                    <div
                        aria-label="Latest Web3 game cards scroller"
                        className="flex md:flex-wrap items-stretch gap-3 sm:gap-4 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible px-2 sm:px-4 md:px-0 scrollbar-hide justify-start md:justify-center snap-x md:snap-none snap-mandatory touch-pan-x w-full"
                    >
                        {dapps.map((card, idx) => (
                            <FeatureCard
                                key={idx}
                                title={card.title}
                                description={card.description}
                                delay={idx * 0.08}
                            />
                        ))}
                    </div>

                    {/* Scroll indicator for mobile - shows user can swipe */}
                    <div className="flex justify-center mt-4 gap-1.5 lg:hidden">
                        {dapps.map((_, idx) => (
                            <div
                                key={idx}
                                className="w-1.5 h-1.5 rounded-full bg-[#05C3FF]/30"
                            />
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        /* Text fade effect - chữ mờ dần thay vì nền đen */
        .description-fade {
          -webkit-mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
          mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
        }
        
        /* Optional: Show scrollbar on hover for desktop */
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

export default LatestWeb3Game;