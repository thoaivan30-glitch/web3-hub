"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import CardPost from "@/modules/client/common/components/CardPost";

const LatestBlogs = () => {
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { when: "beforeChildren", staggerChildren: 0.12 },
        },
    };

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
            className="relative w-screen max-w-none flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Main Content */}
            <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12 flex flex-col items-center">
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

export default LatestBlogs;