"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const BlogIntroSection = () => {
    // ========================================
    // ANIMATION CONFIGURATION
    // ========================================

    // Gentle and subtle easing curves for smooth animations
    const easeOutCubic = [0.25, 0.46, 0.45, 0.94] as const;

    // ========================================
    // ANIMATION VARIANTS
    // ========================================

    // Main container animation - tối ưu
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                when: "beforeChildren",
                staggerChildren: 0.06,
                duration: 0.3,
                ease: easeOutCubic
            },
        },
    };

    // Fade up animation - tối ưu
    const fadeUp: Variants = {
        hidden: {
            opacity: 0,
            y: 15,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: easeOutCubic
            }
        },
    };

    // Slide from left - tối ưu
    const slideLeft: Variants = {
        hidden: {
            opacity: 0,
            x: -15,
        },
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.4,
                ease: easeOutCubic
            },
        },
    };

    // Slide up for cards - tối ưu
    const slideUpCard: Variants = {
        hidden: {
            opacity: 0,
            y: 15,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: easeOutCubic
            },
        },
    };

    // Slide from right - tối ưu
    const slideRight: Variants = {
        hidden: {
            opacity: 0,
            x: 15,
        },
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.4,
                ease: easeOutCubic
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
            <motion.div
                initial="hidden"
                animate="show"
                variants={container}
                className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 motion-element"
            >
                {/* ========================================
            INTRODUCTION TEXT SECTION
            ======================================== */}
                <div className="text-center mt-10 pt-8 sm:pt-12 md:pt-14 mb-6 sm:mb-8 md:mb-10 lg:mb-16">
                    <motion.p
                        variants={fadeUp}
                        className="text-[#D9D9D9] text-center font-poppins font-normal text-sm sm:text-base md:text-lg lg:text-[20px] max-w-3xl mx-auto px-2 sm:px-4 leading-relaxed"
                    >
                        As we move towards the end of 2023, technology continues to evolve. We need to adapt to this evolution. We have seen the rise of cryptocurrencies and social media platforms in the past, but what will be next? Following are the top ten powerful trends in 2024 from crypto to metaverse.
                    </motion.p>
                </div>

                {/* ========================================
            SECTION 1: NON-FUNGIBLE TOKENS (NFTs)
            Layout: Text Card (Left) + Image (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={container}
                    className="relative flex flex-col lg:flex-row items-start lg:items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 md:mb-10 lg:mb-12"
                >
                    {/* Left: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-auto md:h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:mr-[-90px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Non-Fungible Tokens (NFTs)
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            Some time has passed since the invention of Non-Fungible Tokens. Unlike traditional assets, such as stocks or real estate, Non-Fungible Tokens represent a distinct type of digital asset which can be acquired and traded. Companies and individuals buy digital art, collectables and virtual property using Non-Fungible Tokens. We expect to see more companies taking advantage of Non-Fungible Tokens to distribute their content, products, and services in 2024.
                        </p>
                    </motion.div>

                    {/* Right: Image */}
                    <motion.div
                        variants={slideLeft}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <div className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0">
                            <Image
                                src="/image/blog/section-blog-1.png"
                                alt="NFT"
                                width={620}
                                height={494}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 2: METAVERSE
            Layout: Image (Left) + Text Card (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={container}
                    className="relative flex flex-col mt-12 sm:mt-16 md:mt-20 lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
                >
                    {/* Left: Image */}
                    <motion.div
                        variants={slideLeft}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-2.png"
                                alt="Web3 Concept Illustration"
                                width={590}
                                height={500}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                                style={{ objectFit: "cover" }}
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>

                    {/* Right: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-auto md:h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:ml-[-95px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Metaverse
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            A metaverse is a digital universe where you can interact with other humans in a digital space. Metaverse is not a new concept, but technological advances have made it a reality. More people in the metaverse will live their lives, participating in virtual events and shopping for real estate in 2024.
                        </p>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 3: VOICE ASSISTANTS
            Layout: Text Card (Left) + Image (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.3, margin: "-40px 0px -40px 0px" }}
                    variants={container}
                    className="relative flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 md:mb-10 lg:mb-12"
                >
                    {/* Left: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-auto md:h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:mr-[-90px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Voice Assistants
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            Voice assistants have been in our lives for some time but are becoming sophisticated. More people will use voice assistants to control their homes, order food and make payments in 2024.
                        </p>
                    </motion.div>

                    {/* Right: Image */}
                    <motion.div
                        variants={slideRight}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-3.png"
                                alt="Voice Assistants"
                                width={620}
                                height={494}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 4: AUGMENTED REALITY
            Layout: Image (Left) + Text Card (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={container}
                    className="relative flex flex-col mt-12 sm:mt-16 md:mt-20 lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
                >
                    {/* Left: Image */}
                    <motion.div
                        variants={slideLeft}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-4.png"
                                alt="Augmented Reality"
                                width={590}
                                height={500}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                                style={{ objectFit: "cover" }}
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>

                    {/* Right: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-auto md:h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:ml-[-95px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Augmented Reality
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            Augmented reality is a technology which brings digital content to the real world. We expect practical applications in 2024. For example, retailers could use AR to show customers how furniture would look in their homes before buying it.
                        </p>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 5: QUANTUM COMPUTING
            Layout: Text Card (Left) + Image (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.3, margin: "-40px 0px -40px 0px" }}
                    variants={container}
                    className="relative flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 md:mb-10 lg:mb-12"
                >
                    {/* Left: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-auto md:h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:mr-[-90px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Quantum Computing
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            A technology that uses quantum physics for processing information is quantum computing. It&apos;s exponentially fast, powerful, and potent to transform industries such as finance and healthcare. We expect more and more businesses will take advantage of quantum computing in 2024 to have an edge over their competitors.
                        </p>
                    </motion.div>

                    {/* Right: Image */}
                    <motion.div
                        variants={slideRight}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-5.png"
                                alt="Quantum Computing"
                                width={620}
                                height={494}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 6: Cryptocurrencies
            Layout: Image (Left) + Text Card (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={container}
                    className="relative flex flex-col mt-12 sm:mt-16 md:mt-20 lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
                >
                    {/* Left: Image */}
                    <motion.div
                        variants={slideLeft}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-6.png"
                                alt="Cryptocurrencies"
                                width={590}
                                height={500}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                                style={{ objectFit: "cover" }}
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>

                    {/* Right: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-auto md:h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:ml-[-95px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Cryptocurrencies
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            A decade has passed since the introduction of Cryptocurrencies, but many people are unfamiliar with them. Gradually more people are embracing cryptocurrencies as a payment method and investment.
                        </p>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 7 : Cybersecurity
            Layout: Text Card (Left) + Image (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.3, margin: "-40px 0px -40px 0px" }}
                    variants={container}
                    className="relative flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 md:mb-10 lg:mb-12"
                >
                    {/* Left: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:mr-[-90px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Cybersecurity
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            Cybersecurity has become increasingly important due to the increasing number of our lives moving online. We presume more companies will invest in cybersecurity measures to protect their customers&apos; data and there will be more focus on developing sophisticated digital ID solutions in 2024.
                        </p>
                    </motion.div>

                    {/* Right: Image */}
                    <motion.div
                        variants={slideRight}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-7.png"
                                alt="Quantum Computing"
                                width={620}
                                height={494}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 8: Artificial Intelligence
            Layout: Image (Left) + Text Card (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={container}
                    className="relative flex flex-col mt-12 sm:mt-16 md:mt-20 lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
                >
                    {/* Left: Image */}
                    <motion.div
                        variants={slideLeft}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-8.png"
                                alt="Cryptocurrencies"
                                width={590}
                                height={500}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                                style={{ objectFit: "cover" }}
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>

                    {/* Right: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:ml-[-95px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Artificial Intelligence
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            Artificial intelligence is a technology that replicates human intellectual processes through machines. Healthcare and financial sectors are using artificial intelligence. We believe there will be significant expansion of AI implementations in a variety of industries throughout 2024 and beyond. Ai will continue to automate most tasks in the workplace.
                        </p>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 9 : Edge Computing
            Layout: Text Card (Left) + Image (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.3, margin: "-40px 0px -40px 0px" }}
                    variants={container}
                    className="relative flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 md:mb-10 lg:mb-12"
                >
                    {/* Left: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-[420px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:mr-[-90px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Edge Computing
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            Edge computing is a developing computational concept that pertains to a variety of networks and devices located near the user or where the data is produced, for example, an IoT device.

                            It reduces lag time and improves performance. According to research data, there is a projected substantial increase in the adoption of edge computing globally, leading to a significant boost in service expansion.

                        </p>
                    </motion.div>

                    {/* Right: Image */}
                    <motion.div
                        variants={slideRight}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-9.png"
                                alt="Quantum Computing"
                                width={620}
                                height={494}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* ========================================
            SECTION 10: Blockchain
            Layout: Image (Left) + Text Card (Right)
            ======================================== */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={container}
                    className="relative flex flex-col max mt-12 sm:mt-16 md:mt-20 lg:flex-row items-start justify-start gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
                >
                    {/* Left: Image */}
                    <motion.div
                        variants={slideLeft}
                        className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
                    >
                        <motion.div
                            className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3, ease: easeOutCubic }
                            }}
                        >
                            <Image
                                src="/image/blog/section-blog-10.png"
                                alt="Blockchain"
                                width={590}
                                height={500}
                                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                                style={{ objectFit: "cover" }}
                            />
                            <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    </motion.div>

                    {/* Right: Text Card */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full lg:w-[680px] h-full mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#6E197C] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:ml-[-95px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#b321ca] mx-1 sm:mx-0 flex flex-col justify-start"
                    >
                        <h1 className="text-[#F3ACFF] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
                            Blockchain
                        </h1>
                        <p
                            className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
                            style={{ lineHeight: "2", textAlign: "justify" }}
                        >
                            Blockchain is like a digital ledger that keeps track of transactions and information. It&apos;s not controlled by just one computer or authority, but rather by several computers working together. Imagine it as a chain made up of blocks, with each block containing a special ID, the time it was created, and a list of transactions or data. Once a block is added to the chain, it can&apos;t be changed, which means everyone can see what happened, making it transparent and secure. Instead of having one boss, the blockchain relies on everyone involved to agree on what&apos;s happening, making sure everything is legit. It&apos;s not just about money either. Blockchain can be used in lots of cool ways like tracking products in a supply chain, making voting systems more trustworthy, and creating smart contracts that automatically do what they&apos;re supposed to. So, it&apos;s a powerful technology with lots of potential!

                            There is no doubt that this powerful digital ledger technology combined with Ai will make a huge impact in 2024 and beyond.

                            While we step forward in the future, keeping up with these digital trends is vital to maintain relevance and competitiveness. There is no doubt that the above magnificent digital trends will continue to evolve unpredictably. By keeping ourselves updated and adjusting accordingly, we can be ready to embrace the above technologies and can benefit from the integration.
                        </p>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default BlogIntroSection;