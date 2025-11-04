"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import FeatureCard from "@/modules/client/common/components/FeatureCard";
import CardPost from "@/modules/client/common/components/CardPost";

const LatestWeb3Jobs = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 },
    },
  };

  const dapps = [
    {
      title: "Blockchain Developer",
      description:
        "It is the no. 1 ranking dapp in the category of marketplaces where users can buy and sell game items for cryptocurrency. It supports games with the blockchains: Polygon",
    },
    {
      title: "Smart Contract Auditor",
      description:
        "It is one of the most demanded Web3 roles in the security category. Auditors review and test smart contract code for vulnerabilities, ensuring the reliability of decentralized applications before deployment. Most professionals work with Ethereum and BNB Chain networks using tools like MythX and Slither",
    },
    {
      title: "Web3 Front-End Engineer",
      description:
        "This job focuses on creating user-friendly interfaces for decentralized applications (DApps). Engineers combine blockchain APIs, wallet integrations (like MetaMask and WalletConnect), and responsive design frameworks to deliver seamless Web3 user experiences. The role often requires expertise in React, Next.js, and Web3.js or Ethers.js",
    },
    {
      title: "Tokenomics Analyst",
      description:
        "A top Web3 career in the crypto economy category. Tokenomics analysts design and analyze the economic models of blockchain projects, ensuring sustainable growth, fair token distribution, and community incentives. This role bridges technical knowledge with financial modeling and game theory",
    },
    {
      title: "Community & Ecosystem Manager",
      description:
        "This job ranks among the highest in the marketing and ecosystem growth category. Managers build and maintain active Web3 communities across platforms like Discord, Telegram, and X (Twitter). They organize events, partnerships, and governance proposals to increase engagement and adoption within blockchain ecosystems.",
    },
  ];

  const posts = [
    {
      title:
        '"Ethernal Hues" Collection Sets New Record for Generative Art on Art Blocks.',
      description:
        "NEW YORK – The generative art collection 'Ethernal Hues' by digital artists has set a new sales record on Art Blocks, highlighting the growing demand for on-chain art.",
      image: "/image/home/new-1.png",
      href: "/posts/ethernal-hues-record",
    },
    {
      title:
        "Ethernal Hues Collection Sets New Record for Generative Art on Art Blocks.",
      description:
        "NEW YORK – The generative art collection Ethernal Hues by digital artist Kjetil Golid has taken the community by storm, with total trading volume surpassing 5,000 ETH (approximately $15 million) in just 24 hours after its debut on the Art Blocks platform. The work is being praised for its algorithmic complexity and its ability to produce unique color variations, solidifying generative art's position as one of the most creative and valuable sectors in the NFT space.",
      image: "/image/home/new-2.png",
      href: "/posts/ubisoft-nft",
    },
    {
      title:
        "OpenSea Officially Integrates ERC-6551 Standard, Allowing NFTs to Own Other Assets.",
      description:
        "SAN FRANCISCO – The world's largest NFT marketplace, OpenSea, has announced the completed integration of the ERC-6551 standard, also known as Token Bound Accounts This upgrade allows each NFT to function as its own wallet, capable of owning other ERC-20, ERC-721, and ERC-1155 tokens. Experts consider this a breakthrough that unlocks countless new applications for NFTs in gaming and the metaverse, where characters (as NFTs) can now manage their own inventories on-chain.",
      image: "/image/home/new-3.png",
      href: "/posts/l2-dau-growth",
    },
    {
      title:
        "Nike and RTFKT Unveil CryptoKicks v2 Sneaker Line Combining NFC and Dynamic NFTs.",
      description:
        "PORTLAND – Following the success of the first CryptoKicks line, Nike and Web3 studio RTFKT have announced the next generation of blockchain-connected sneakers. The CryptoKicks v2 line will be embedded with an NFC (Near Field Communication) chip. When a user scans the chip with their phone, the shoe's corresponding NFT will evolve as a dynamic NFT, recording its movement history and unlocking exclusive rewards in both the real and virtual worlds. This is seen as a prime example of connecting physical and digital assets (phygital).",
      image: "/image/home/new-4.png",
      href: "/posts/l2-dau-growth",
    },
    {
      title:
        "ApeCoin DAO Votes to Approve Proposal to Build Its Own Metaverse Game.",
      description:
        "MIAMI – The ApeCoin DAO, the decentralized autonomous organization for the Bored Ape Yacht Club (BAYC) ecosystem, has voted to approve a multi-million dollar proposal to fund the development of an exclusive metaverse game. The game promises to be a massive open world where owners of Yuga Labs NFTs (such as Bored Apes, CryptoPunks, and Meebits) can interact, build, and participate in a player-run economy. This decision highlights the trend of major NFT communities building their own products and ecosystems.",
      image: "/image/home/new-5.png",
      href: "/posts/l2-dau-growth",
    },
  ];

  return (
    <section className="relative w-screen min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Fixed Background Image */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/image/home/Web3IntroSection.png"
          alt="Web3 Background"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay (for readability on small screens) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 md:hidden" />
      </div>

      {/* Foreground Animated Content */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="flex-1 mt-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12 flex flex-col items-center"
      >
        {/* Header: Latest Web3 Jobs */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between mb-3 px-2 sm:px-4 md:px-0">
            <h2 className="text-[#D9D9D9] text-sm sm:text-base md:text-lg font-bold tracking-tight">
              Latest Web3 Jobs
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

        {/* Job Cards */}
        <div
          className="relative mb-20 pb-8 pt-4 w-full flex flex-col items-center"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(5, 195, 255, 0.3) transparent",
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
          <div className="flex justify-center mt-4 gap-1.5 lg:hidden">
            {dapps.map((_, idx) => (
              <div
                key={idx}
                className="w-1.5 h-1.5 rounded-full bg-[#05C3FF]/30"
              />
            ))}
          </div>
        </div>

        {/* Header: Latest Web3 News */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between mb-3 px-2 sm:px-4 md:px-0">
            <h2 className="text-[#D9D9D9] text-sm sm:text-base md:text-lg font-bold tracking-tight">
              Latest Web3 News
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

        {/* Post Cards */}
        <div
          className="relative mb-10 pb-8 pt-4 w-full flex flex-col items-center"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(5, 195, 255, 0.3) transparent",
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
      </motion.div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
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
    </section>
  );
};

export default LatestWeb3Jobs;
