"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type FeatureCardProps = {
  title: string;
  description: string;
  image?: string | null;
  delay?: number;
};

const FeatureCard = ({ title, description, image, delay = 0 }: FeatureCardProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      }}
      className="relative overflow-hidden flex-shrink-0 w-[200px] h-[247.37px] rounded-[16px] border border-solid border-[#05C3FF] bg-[#0b0e18] group transition-all duration-500 hover:shadow-[0_0_30px_rgba(5,195,255,0.3)]"
    >
      {image ? (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="200px"
            quality={100}
          />
        </div>
      ) : (
        <div className="absolute inset-0 rounded-2xl" style={{ backgroundColor: "#161342" }} />
      )}

      {image && (
        <div className="absolute inset-0 bg-black/80 transition-colors duration-500" />
      )}

      <div className="relative z-10 h-full grid grid-rows-[auto_1fr_auto] p-3">
        <div className="min-h-[48px] flex items-start justify-start">
          <h3 className="text-white ml-1 font-roboto font-semibold text-[18px] leading-tight text-left line-clamp-2">
            {title}
          </h3>
        </div>

        <div className="relative overflow-hidden px-1 description-fade">
          <p className="text-white/85 text-[13px] text-left leading-5 font-medium">
            {description}
          </p>
        </div>

        <div className="flex justify-center items-end pt-2">
          <button
            className="inline-flex items-center justify-center w-[90px] h-[28px] rounded-xl bg-gradient-to-r from-[rgba(30,119,184,0.67)] to-[rgba(160,41,190,0.67)] border border-white/30 shadow-[0_0_14px_-1px_#0057FF] text-white text-xs font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 active:scale-95"
          >
            View
          </button>
        </div>
      </div>

      <style jsx>{`
          .description-fade {
            -webkit-mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
            mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
          }
        `}</style>
    </motion.div>
  );
};

export default FeatureCard;

