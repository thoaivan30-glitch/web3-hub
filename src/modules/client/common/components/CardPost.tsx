"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type CardPostProps = {
  title: string;
  description: string;
  image?: string | null;
  href?: string;
  delay?: number;
};

const CardPost = ({ title, description, image, href = "#", delay = 0 }: CardPostProps) => {
  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      }}
      className="relative overflow-hidden flex-shrink-0 w-[200px] h-[247.37px] rounded-[16px] border border-solid border-[#05C3FF] bg-[#161342] group transition-all duration-500 hover:shadow-[0_0_30px_rgba(5,195,255,0.3)]"
    >
      {/* Top image header */}
      <div className="w-full h-[100px] overflow-hidden rounded-2xl">
        {image ? (
          <div className="relative w-full h-full">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              quality={100}
              sizes="200px"
            />
          </div>
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: "#161342" }} />
        )}
      </div>

      <div className="relative z-10 h-[calc(100%-100px)] grid grid-rows-[auto_1fr_auto] px-3 py-3">
        <div className="min-h-[40px] flex items-start justify-start">
          <h3 className="text-white ml-1 font-roboto font-medium text-[12px] leading-snug text-left line-clamp-2">
            {title}
          </h3>
        </div>

        <div className="relative overflow-hidden px-1 py-2 description-fade">
          <p className="text-white/85 text-[11px] text-left leading-4 font-medium">
            {description}
          </p>
        </div>

        <div className="flex justify-center items-end">
          <Link
            href={href}
            className="inline-flex items-center justify-center w-[90px] h-[28px] rounded-xl bg-gradient-to-r from-[rgba(30,119,184,0.67)] to-[rgba(160,41,190,0.67)] border border-white shadow-[0_0_14px_-1px_#0057FF] text-white text-xs font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 active:scale-95"
          >
            View
          </Link>
        </div>
      </div>

      <style jsx>{`
        .description-fade {
          -webkit-mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
          mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
        }
      `}</style>
    </motion.article>
  );
};

export default CardPost;


