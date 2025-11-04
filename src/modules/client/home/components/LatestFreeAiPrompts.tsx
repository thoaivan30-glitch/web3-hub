"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FeatureCard from "@/modules/client/common/components/FeatureCard";
import type { Variants } from "framer-motion";
import CardPost from "@/modules/client/common/components/CardPost";
import LatestBlogs from "./LatestBlogs";

const LatestFreeAiPrompts = () => {
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { when: "beforeChildren", staggerChildren: 0.12 },
        },
    };

    const dapps = [
        {
            title: "ChatGPT",
            description:
                "It is the fastest rising AI tool in terms of popularity. ChatGPT is a content writing tool. It is initially free of cost, however, it costs 20 dollars per month for registering to plus subscription. It responds with comprehensive answers to ",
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

    const posts = [
        {
            title: "Cyberpunk Ronin in a Neon Alley",
            description:
                "Cyberpunk ronin walking through a rain-slicked neon Tokyo alleyway, holographic koi fish swim in the air, cinematic lighting, ultra-detailed, 8K, photorealistic, cinematic composition.",
            image: "/image/home/ai-1.png",
            href: "/posts/ethernal-hues-record",
        },
        {
            title: "Celestial Dragon & The Crystal Mountain",
            description:
                "Ancient celestial dragon coiled around a crystalline mountain peak, galaxies and nebulae swirling in the background, bioluminescent scales, epic fantasy art, style of Dan Mumford and Caspar David Friedrich, majestic.",
            image: "/image/home/ai-2.png",
            href: "/posts/ubisoft-nft",
        },
        {
            title: "The Surreal Astronaut Helmet",
            description:
                "A colossal astronaut helmet half-buried in a desert of crimson sand, with a vibrant coral reef growing inside it. Surrealism, hyper-realistic, volumetric lighting, wide-angle shot, cinematic atmosphere.",
            image: "/image/home/ai-3.png",
            href: "/posts/l2-dau-growth",
        },
        {
            title: "Alien Mushroom Forest",
            description:
                "Bioluminescent mushroom forest on an alien planet at twilight, glowing rivers flow through the landscape, two moons in the sky, style of Avatar, octane render, intricate details, magical.",
            image: "/image/home/ai-4.png",
            href: "/posts/l2-dau-growth",
        },
        {
            title: "Female Space Pirate Captain",
            description: "Character concept art of a female space pirate captain, intricate mechanical arm, confident expression, leather jacket with glowing sci-fi details, full body portrait, style of Artgerm and Loish, character design sheet.",
            image: "/image/home/ai-5.png",
            href: "/posts/l2-dau-growth",
        },
    ];

    return (
        <motion.section
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
            className="relative w-screen max-w-none min-h-screen flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Image - Optimized for all screen sizes */}
            <div className="absolute inset-0 -z-10">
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
                {/* Gradient overlay for better text readability on mobile */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 md:hidden" />
            </div>
            {/* Bottom Center Image - Centered */}
            <div className="w-full flex justify-center">
                <div className="relative group w-full max-w-[340px] sm:max-w-md md:max-w-lg lg:max-w-2xl">
                    <Image
                        src="/image/home/section-4.png"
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
            {/* Main Content */}
            <div className="flex-1 mt-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12 flex flex-col items-center">
                {/* Posts Section using CardPost */}
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
                    <div className="flex items-center justify-between mb-3 px-2 sm:px-4 md:px-0">
                        <h2 className="text-[#D9D9D9] text-sm sm:text-base md:text-lg font-bold tracking-tight">
                            Latest Free Ai Prompts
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
                <div
                    className="relative pb-8 sm:pb-10 md:pb-12 pt-4 sm:pt-5 w-full flex flex-col items-center"
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: 'rgba(5, 195, 255, 0.3) transparent'
                    }}
                >
                    <div
                        aria-label="Latest Web3 news posts scroller"
                        className="flex md:flex-wrap items-stretch gap-4 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible px-2 sm:px-4 md:px-0 scrollbar-hide justify-start md:justify-center snap-x md:snap-none snap-mandatory touch-pan-x w-full"
                    >
                        {posts.map((post, idx) => (
                            <CardPost
                                key={idx}
                                title={post.title}
                                description={post.description}
                                image={post.image}
                                href={post.href}
                                delay={idx * 0.08}
                            />
                        ))}
                    </div>
                </div>
                {/* Latest Dapps Header - Better mobile alignment */}
                <div className="py-3 sm:py-4 mx-auto w-full max-w-7xl">
                    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
                        <div className="flex items-center justify-between mb-3 px-2 sm:px-4 md:px-0">
                            <h2 className="text-[#D9D9D9] text-sm sm:text-base md:text-lg font-bold tracking-tight">
                                Latest Web3 AI Tools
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
                        aria-label="Latest Web3 jobs cards scroller"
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
                <LatestBlogs />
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

export default LatestFreeAiPrompts;