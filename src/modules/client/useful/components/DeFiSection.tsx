"use client";

import { OptimizedMotionDiv } from "@/common/components/OptimizedMotion";
import type { Variants } from "motion/react";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";



// Categories Data
const categories = [
    {
        id: "defi",
        title: "DECENTRALIZED FINANCE",
        titleHighlight: "(DEFI)",
        subtitle: "Reshaping the global financial system.",
        hasBlueBorder: true, // Cards có border xanh
        cards: [
            {
                id: 1,
                title: "Decentralized Exchanges",
                subtitle: "(DEX)",
                description: "Peer-to-peer trading, secure and transparent.",
                iconName: "fa7-solid:exchange",
                platforms: ["Uniswap", "PancakeSwap", "dYdX"]
            },
            {
                id: 2,
                title: "Lending & Borrowing",
                subtitle: "",
                description: "Optimize your assets with decentralized lending protocols.",
                iconName: "fa7-solid:coins",
                platforms: ["Aave", "Compound", "MakerDAO"]
            },
            {
                id: 3,
                title: "Asset Management",
                subtitle: "",
                description: "Tools and platforms to effectively manage your Web3 investment portfolio.",
                iconName: "solar:pie-chart-2-bold",
                platforms: ["Zapper", "Zerion"]
            }
        ]
    },
    {
        id: "nft",
        title: "NFTs",
        titleHighlight: "& THE CREATOR ECONOMY",
        subtitle: "Digital ownership for everyone.",
        hasBlueBorder: false, // Cards không có border xanh
        cards: [
            {
                id: 4,
                title: "NFT Marketplaces",
                subtitle: "",
                description: "Where you can buy, sell, and discover unique digital assets.",
                iconName: "ic:outline-storefront",
                platforms: ["OpenSea", "Magic Eden", "LooksRare"]
            },
            {
                id: 5,
                title: "Music & Art",
                subtitle: "",
                description: "Platforms empowering artists to release and monetize their work directly.",
                iconName: "majesticons:music",
                platforms: ["Sound.xyz", "Audius", "Foundation"]
            },
            {
                id: 6,
                title: "GameFi & Metaverse",
                subtitle: "",
                description: "Play games to earn and build your own virtual worlds.",
                iconName: "fluent:games-16-filled",
                platforms: ["Axie Infinity", "The Sandbox", "Decentraland"]
            }
        ]
    },
    {
        id: "infrastructure",
        title: "INFRASTRUCTURE",
        titleHighlight: "& TOOLS",
        subtitle: "The foundation for a decentralized world.",
        hasBlueBorder: true, // Cards có border xanh
        cards: [
            {
                id: 7,
                title: "Decentralized Storage",
                subtitle: "",
                description: "Secure, censorship-resistant, and distributed data storage.",
                iconName: "mdi:database",
                platforms: ["Arweave", "Filecoin", "Storj"]
            },
            {
                id: 8,
                title: "Decentralized Identity",
                subtitle: "",
                description: "Take full control of your digital identity.",
                iconName: "mdi:card-account-details",
                platforms: ["ENS", "Unstoppable Domains"]
            },
            {
                id: 9,
                title: "Web3 Browsers",
                subtitle: "",
                description: "Experience the decentralized internet seamlessly.",
                iconName: "tdesign:internet-filled",
                platforms: ["Brave", "Opera Crypto"]
            }
        ]
    },
    {
        id: "dao",
        title: "DECENTRALIZED AUTONOMOUS ORGANIZATIONS",
        titleHighlight: "(DAOs)",
        subtitle: "The future of governance and collaboration.",
        hasBlueBorder: false, // Cards không có border xanh
        cards: [
            {
                id: 10,
                title: "DAO Creation Platforms",
                subtitle: "",
                description: "Easily create and manage decentralized autonomous organizations.",
                iconName: "mdi:account-group",
                platforms: ["Aragon", "Syndicate"]
            },
            {
                id: 11,
                title: "Governance Tools",
                subtitle: "",
                description: "Tools that help DAO members participate in decision-making.",
                iconName: "fa7-solid:vote-yea",
                platforms: ["Snapshot", "Tally"]
            }
        ]
    }
];

const DeFiSection = () => {
    // ========================================
    // ANIMATION CONFIGURATION
    // ========================================

    // Gentle and subtle easing curves for smooth animations
    const easeOutCubic = [0.33, 1, 0.68, 1] as const;

    // ========================================
    // ANIMATION VARIANTS
    // ========================================

    // Main container animation - controls overall timing
    // Sử dụng optimized container từ OptimizedMotion
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                when: "beforeChildren",
                staggerChildren: 0.08, // Giảm từ 0.15 xuống 0.08
                delayChildren: 0.05, // Giảm từ 0.1 xuống 0.05
                duration: 0.3, // Giảm từ 0.5 xuống 0.3
                ease: easeOutCubic
            },
        },
    };

    // Fade up animation for title - tối ưu
    const fadeUpTitle: Variants = {
        hidden: {
            opacity: 0,
            y: 20, // Giảm từ 30 xuống 20
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4, // Giảm từ 0.8 xuống 0.4
                ease: easeOutCubic,
            }
        },
    };

    // Slide up animation for cards - tối ưu (bỏ scale để tránh reflow)
    const slideUpCard: Variants = {
        hidden: {
            opacity: 0,
            y: 30, // Giảm từ 40 xuống 30
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4, // Giảm từ 0.6 xuống 0.4
                ease: easeOutCubic,
            },
        },
    };

    return (
        <section className="relative w-screen overflow-hidden flex items-center min-h-[350px] sm:min-h-[450px] md:min-h-[600px] lg:min-h-0">
            {/* ========================================
          BACKGROUND IMAGE SECTION - REPEATING
          ======================================== */}
            {/* Desktop: Repeating background */}
            <div
                className="absolute inset-0 -z-10 hidden lg:block bg-repeat-y bg-[length:100%_auto] bg-top"
                style={{ backgroundImage: "url('/image/home/Web3IntroSection.png')" }}
            />
            {/* Mobile: Solid color background */}
            <div className="absolute inset-0 -z-10 lg:hidden bg-[#0a0f2c]" />

            {/* ========================================
          MAIN CONTENT SECTION
          ======================================== */}
            <div className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 motion-element py-16 sm:py-20 md:py-24">
                {categories.map((category) => (
                    <OptimizedMotionDiv
                        key={category.id}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.15 }} // Thay đổi once: true và giảm amount
                        variants={container}
                        className="mb-20 sm:mb-24 md:mb-32 last:mb-0"
                    >
                        {/* Header Section */}
                        <OptimizedMotionDiv 
                            variants={fadeUpTitle} 
                            className="text-center mb-12 sm:mb-16"
                        >
                            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                <span className="text-white">{category.title} </span>
                                <span className="text-[#D45C28]">{category.titleHighlight}</span>
                            </h1>
                            <p className="text-[#FFFFFFCC] text-base sm:text-lg md:text-xl">
                                {category.subtitle}
                            </p>
                        </OptimizedMotionDiv>

                        {/* Cards Grid */}
                        <div className={`grid gap-6 sm:gap-8 ${
                            category.cards.length === 1 
                                ? 'grid-cols-1 justify-items-center' 
                                : category.cards.length === 2 
                                ? 'grid-cols-1 md:grid-cols-2 justify-items-center max-w-[850px] mx-auto' 
                                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                        }`}>
                            {category.cards.map((card, cardIndex) => (
                                <OptimizedMotionDiv
                                    key={card.id}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.15 }} // Thay đổi once: true
                                    variants={slideUpCard}
                                    transition={{ delay: cardIndex * 0.1 }}
                                    className={`w-full max-w-[390px] h-[362px] ${category.cards.length >= 3 ? 'mx-auto' : ''} bg-gradient-to-br from-[#161342] to-[#06001D] border ${
                                        category.hasBlueBorder ? 'border-[#05C3FF]' : 'border-[#2a3f5f]'
                                    } rounded-2xl p-6 sm:p-8 hover:border-[#b105e1] transition-all duration-300 group`}
                                >
                                    {/* Icon */}
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#1E77B8] to-[#A029BE] rounded-xl flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-200">
                                        <IconifyIcon icon={card.iconName} className="w-6 h-6 sm:w-7 sm:h-7 text-white hover:text-white/80" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl sm:text-2xl font-bold text-[#F3ACFF] mb-4">
                                        {card.title}
                                        {card.subtitle && <><br />{card.subtitle}</>}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-[#FFFFFFCC] text-sm sm:text-base mb-6 leading-relaxed">
                                        {card.description}
                                    </p>

                                    {/* Featured Platforms */}
                                    <div className="space-y-3">
                                        <p className="text-[#FFFFFFCC] text-xs sm:text-sm">Featured Platforms:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {card.platforms.map((platform) => (
                                                <span
                                                    key={platform}
                                                    className="px-3 py-1.5 bg-[#F3ACFF33] cursor-pointer text-white rounded-full text-xs sm:text-sm hover:bg-[#F3ACFF55]"
                                                >
                                                    {platform}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </OptimizedMotionDiv>
                            ))}
                        </div>
                    </OptimizedMotionDiv>
                ))}
            </div>
        </section>
    );
};

export default DeFiSection;