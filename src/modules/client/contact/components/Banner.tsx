"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { usePathname } from "next/navigation";

const Banner = () => {
    const pathname = usePathname();
    const easingStandard = [0.39, 0.575, 0.565, 1] as const;

    const fadeIn: Variants = {
        hidden: { opacity: 0, y: 30 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: easingStandard },
        },
    };

    return (
        <section
            key={pathname}
            className="relative w-screen h-[220px] sm:h-[300px] md:h-[420px] lg:h-[520px] xl:h-[580px] overflow-hidden flex items-center justify-center px-3 sm:px-6"
        >
            {/* Background image */}
            <Image
                src="/image/contact/banner-contact.png"
                alt="Contact Background"
                fill
                priority
                quality={100}
                sizes="100vw"
                className="object-cover"
            />

            {/* Section-1 image on the left */}
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3, margin: "-40px 0px -40px 0px" }}
                variants={fadeIn}
                className="absolute bottom-0 left-[-8px] sm:left-0 sm:ml-6 md:ml-8 z-10 w-[52%] sm:w-[46%] md:w-[42%] lg:w-[38%] xl:w-[36%] pointer-events-none"
            >
                <Image
                    src="/image/contact/section-1.png"
                    alt="Character"
                    width={800}
                    height={800}
                    priority
                    className="w-full h-auto object-contain select-none"
                />
            </motion.div>

            {/* Center text */}
            <motion.h1
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3, margin: "-40px 0px -40px 0px" }}
                variants={fadeIn}
                className="relative z-20 text-white font-bold text-[1.6rem] sm:text-4xl md:text-5xl lg:text-6xl text-center px-2"
                style={{
                    textShadow: "0 0 20px rgba(0,0,0,0.5)",
                    letterSpacing: "0.5px",
                }}
            >
                Contact Us
            </motion.h1>
        </section>
    );
};

export default Banner;
