"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

// ✅ Responsive button style hook
const useButtonStyle = (wide: boolean, isHovered: boolean): React.CSSProperties => {
  return {
    height: "38px",
    minWidth: wide ? "min(90vw, 160px)" : "min(38vw, 74px)",
    borderRadius: "12px",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: isHovered ? "#A029BE" : "#FFFFFF",
    background:
      "linear-gradient(90deg, rgba(30,119,184,0.67) 0%, rgba(160,41,190,0.67) 100%)",
    boxShadow: isHovered
      ? "0px 0px 20px 1px #0057FF"
      : "0px 0px 14px -1px #0057FF",
    fontWeight: 500,
    fontSize: "clamp(12px, 4vw, 14px)",
    color: "#fff",
    transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
    padding: "0 10px",
    textAlign: "center" as const,
    whiteSpace: "nowrap" as const,
    transform: isHovered ? "translateY(-2px) scale(1.05)" : undefined,
  };
};

const Web3Domains = () => {
  const easing = [0.39, 0.575, 0.565, 1] as const;

  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.08 } },
  };

  const rowVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easing } },
  };

  const domains = [
    ".eth", ".sol", ".web3", ".vr", ".chain", ".address", ".i", ".dodge", ".shib", ".btc",
    ".crypto", ".nft", ".x", ".wallet", ".polygon", ".dao", ".888", ".zil",
    ".binanceus", ".blockchain", ".bitcoin", ".metaverse", ".bit", ".coin", ".bazar", ".onion",
  ];

  // ✅ Button component
  const DomainButton = ({
    domain,
    wide = false,
    delay = 0,
  }: {
    domain: string;
    wide?: boolean;
    delay?: number;
  }) => {
    const [isHovered, setHovered] = React.useState(false);
    const style = useButtonStyle(wide, isHovered);

    return (
      <motion.button
        variants={itemVariants}
        transition={{ delay: delay / 1000 }}
        style={style}
        className="flex items-center justify-center transition-all duration-500 ease-out responsive-button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span className="relative z-10">{domain}</span>
      </motion.button>
    );
  };

  return (
    <section className="relative w-screen max-w-none py-7 sm:py-10 md:py-16 overflow-hidden bg-black">
      {/* ✅ Background image (render ngay, không bị animate) */}
      <Image
        src="/image/home/Web3Domains.jpg"
        alt="Web3 Domains Background"
        fill
        sizes="100vw"
        style={{
          objectFit: "cover",
          objectPosition: "center",
          zIndex: 0,
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
        }}
        className="w-full h-full"
        quality={100}
        priority
      />

      {/* ✅ Overlay */}
      <div className="absolute inset-0 bg-black/30 z-[1]" />

      {/* Decorative stars */}
      <div className="hidden xs:block absolute top-20 right-20 z-[2] w-6 h-6 bg-white rounded-full opacity-60 animate-pulse" />
      <div className="hidden xs:block absolute top-32 right-32 w-2 h-2 bg-white rounded-full opacity-60 animate-bounce" />
      <div className="hidden xs:block absolute top-40 right-16 w-1 h-1 bg-cyan-300 rounded-full opacity-80 animate-ping" />

      {/* ✅ Only animate content */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="relative z-[3] max-w-6xl mx-auto flex flex-col items-center justify-center space-y-3 sm:space-y-5 px-2 sm:px-0"
      >
        {[0, 10, 18, 22].map((start, rowIndex) => (
          <motion.div
            key={rowIndex}
            variants={rowVariants}
            className="w-full flex flex-wrap justify-center gap-2 sm:gap-3"
          >
            {domains
              .slice(start, start + (rowIndex === 2 ? 4 : rowIndex === 3 ? 4 : 8))
              .map((domain, i) => (
                <DomainButton
                  key={domain}
                  domain={domain}
                  wide={rowIndex === 2}
                  delay={rowIndex * 800 + i * 80}
                />
              ))}
          </motion.div>
        ))}
      </motion.div>

      {/* ✅ Responsive tweak */}
      <style jsx global>{`
        .responsive-button {
          width: 90px;
          height: 38px;
          padding: 0 10px;
        }
        @media (min-width: 640px) {
          .responsive-button {
            height: 42px;
            padding: 0 16px;
          }
        }
        @media (max-width: 480px) {
          .w-full.flex.flex-wrap.justify-center.gap-2\\ sm\\:gap-3 > button {
            min-width: 44vw !important;
            font-size: 13px !important;
            height: 36px !important;
          }
        }
        @media (max-width: 420px) {
          .w-full.flex.flex-wrap.justify-center.gap-2\\ sm\\:gap-3 > button {
            min-width: 90vw !important;
            margin-bottom: 10px;
          }
        }
      `}</style>
    </section>
  );
};

export default Web3Domains;
