"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const OurValue: React.FC = () => {
    // Subtle easing curve - mượt mà và tinh tế
    const subtleEase = [0.25, 0.46, 0.45, 0.94] as const;

    const values = [
        { id: 1, name: 'Decentralization', row: 1 },
        { id: 2, name: 'Privacy', row: 1 },
        { id: 3, name: 'Security', row: 1 },
        { id: 4, name: 'Transparency', row: 1 },
        { id: 5, name: 'Open Source', row: 1 },
        { id: 6, name: 'Interoperability', row: 2 },
        { id: 7, name: 'Scalability', row: 2 },
        { id: 8, name: 'Accessibility', row: 2 },
    ];

    const firstRowValues = values.filter(value => value.row === 1);
    const secondRowValues = values.filter(value => value.row === 2);

    // Animation variants - nhẹ nhàng và tinh tế
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { 
                when: "beforeChildren", 
                staggerChildren: 0.06,
                duration: 0.6,
                ease: subtleEase
            },
        },
    };

    const fadeUp: Variants = {
        hidden: { 
            opacity: 0, 
            y: 12
        },
        show: { 
            opacity: 1, 
            y: 0,
            transition: { 
                duration: 0.7, 
                ease: subtleEase
            } 
        },
    };

    const scaleIn: Variants = {
        hidden: { 
            opacity: 0
        },
        show: {
            opacity: 1,
            transition: { 
                duration: 0.8, 
                ease: subtleEase
            },
        },
    };

    const buttonVariants: Variants = {
        hidden: { 
            opacity: 0, 
            y: 8
        },
        show: {
            opacity: 1,
            y: 0,
            transition: { 
                duration: 0.6, 
                ease: subtleEase
            },
        },
    };

    return (
        <div className="relative min-h-[400px] sm:h-[500px] lg:h-[575px] w-screen overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/image/about/our-value.png"
                    alt="About Us Banner"
                    fill
                    priority
                    quality={100}
                    sizes="100vw"
                    className="object-cover"
                    style={{
                        objectPosition: "center",
                    }}
                />
            </div>

            {/* Main Container */}
            <div className="relative z-10 flex min-h-[400px] sm:h-[500px] lg:h-[575px] items-center justify-center px-2 sm:px-4 py-8 sm:py-12 lg:py-20">
                <motion.div 
                    className="relative w-full max-w-6xl motion-element"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ 
                        once: true, 
                        amount: 0.15
                    }}
                    variants={container}
                >
                    {/* Central Container */}
                    <motion.div 
                        className="relative rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12"
                        variants={scaleIn}
                    >
                        {/* Circuitry/Network Elements */}
                        <div className="absolute inset-0 overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl">
                            {/* Circuit lines */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                {/* Horizontal lines */}
                                <line x1="10" y1="20" x2="90" y2="20" stroke="url(#gradient1)" strokeWidth="0.1" opacity="0.6" />
                                <line x1="10" y1="80" x2="90" y2="80" stroke="url(#gradient1)" strokeWidth="0.1" opacity="0.6" />

                                {/* Vertical lines */}
                                <line x1="20" y1="10" x2="20" y2="90" stroke="url(#gradient1)" strokeWidth="0.1" opacity="0.6" />
                                <line x1="80" y1="10" x2="80" y2="90" stroke="url(#gradient1)" strokeWidth="0.1" opacity="0.6" />

                                {/* Diagonal lines */}
                                <line x1="15" y1="15" x2="85" y2="85" stroke="url(#gradient2)" strokeWidth="0.05" opacity="0.4" />
                                <line x1="85" y1="15" x2="15" y2="85" stroke="url(#gradient2)" strokeWidth="0.05" opacity="0.4" />

                                {/* Glowing dots */}
                                <circle cx="20" cy="20" r="0.3" fill="url(#gradient3)" opacity="0.8" />
                                <circle cx="80" cy="20" r="0.3" fill="url(#gradient3)" opacity="0.8" />
                                <circle cx="20" cy="80" r="0.3" fill="url(#gradient3)" opacity="0.8" />
                                <circle cx="80" cy="80" r="0.3" fill="url(#gradient3)" opacity="0.8" />
                                <circle cx="50" cy="50" r="0.2" fill="url(#gradient3)" opacity="0.6" />

                                {/* Gradients */}
                                <defs>
                                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#00FFFF" />
                                        <stop offset="100%" stopColor="#8B5CF6" />
                                    </linearGradient>
                                    <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#3B82F6" />
                                        <stop offset="100%" stopColor="#8B5CF6" />
                                    </linearGradient>
                                    <radialGradient id="gradient3" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="#00FFFF" />
                                        <stop offset="100%" stopColor="#3B82F6" />
                                    </radialGradient>
                                </defs>
                            </svg>
                        </div>

                        {/* Earth Graphic - Hidden on mobile, visible from tablet up */}
                        <div className="hidden sm:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                            <div className="relative w-[400px] h-[113px] md:w-[600px] md:h-[170px] lg:w-[800px] lg:h-[225px] xl:w-[1290px] xl:h-[363px] opacity-100">
                                <Image
                                    src="/image/about/earth.png"
                                    alt="About Us Banner"
                                    fill
                                    priority
                                    quality={100}
                                    sizes="(max-width: 768px) 400px, (max-width: 1024px) 600px, (max-width: 1280px) 800px, 1290px"
                                    className="object-contain rounded-lg"
                                    style={{
                                        objectPosition: "center",
                                    }}
                                />
                            </div>
                        </div>

                        {/* Title */}
                        <motion.div 
                            className="relative z-20 text-center mb-8 sm:mb-12 lg:mb-16"
                            variants={fadeUp}
                        >
                            <motion.h1 
                                className="text-xl sm:text-2xl lg:text-3xl font-poppins font-semibold text-[#D9D9D9] mb-2 sm:mb-4"
                                variants={fadeUp}
                            >
                                Our Values
                            </motion.h1>
                        </motion.div>

                        {/* Values Grid */}
                        <motion.div 
                            className="relative z-20 space-y-4 sm:space-y-6 lg:space-y-8"
                            variants={container}
                        >
                            {/* First Row */}
                            <motion.div 
                                className="flex justify-center gap-2 sm:gap-3 lg:gap-4 flex-wrap max-w-xs sm:max-w-2xl lg:max-w-none mx-auto"
                                variants={container}
                            >
                                {firstRowValues.map((value) => (
                                    <motion.button
                                        key={value.id}
                                        className="group relative w-[140px] h-[44px] sm:w-[160px] sm:h-[48px] lg:w-[177px] lg:h-[52px] rounded-md sm:rounded-lg transition-all duration-300 hover:scale-[1.02] border border-cyan-500/30 flex items-center justify-center touch-manipulation"
                                        style={{
                                            background: 'linear-gradient(94.93deg, #224D88 0%, #68248C 100%)'
                                        }}
                                        variants={buttonVariants}
                                        whileHover={{ 
                                            scale: 1.02,
                                            transition: { duration: 0.3, ease: subtleEase }
                                        }}
                                        whileTap={{ scale: 0.99 }}
                                    >
                                        <span className="text-white font-medium text-xs sm:text-sm whitespace-nowrap px-1">
                                            {value.name}
                                        </span>

                                        {/* Glowing effect on hover */}
                                        <div className="absolute inset-0 rounded-md sm:rounded-lg bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                                    </motion.button>
                                ))}
                            </motion.div>

                            {/* Second Row */}
                            <motion.div 
                                className="flex justify-center gap-2 sm:gap-3 lg:gap-4 flex-wrap max-w-xs sm:max-w-2xl lg:max-w-none mx-auto"
                                variants={container}
                            >
                                {secondRowValues.map((value) => (
                                    <motion.button
                                        key={value.id}
                                        className="group relative w-[140px] h-[44px] sm:w-[160px] sm:h-[48px] lg:w-[177px] lg:h-[52px] rounded-md sm:rounded-lg transition-all duration-300 hover:scale-[1.02] border border-cyan-500/30 flex items-center justify-center touch-manipulation"
                                        style={{
                                            background: 'linear-gradient(94.93deg, #224D88 0%, #68248C 100%)'
                                        }}
                                        variants={buttonVariants}
                                        whileHover={{ 
                                            scale: 1.02,
                                            transition: { duration: 0.3, ease: subtleEase }
                                        }}
                                        whileTap={{ scale: 0.99 }}
                                    >
                                        <span className="text-white font-medium text-xs sm:text-sm whitespace-nowrap px-1">
                                            {value.name}
                                        </span>

                                        {/* Glowing effect on hover */}
                                        <div className="absolute inset-0 rounded-md sm:rounded-lg bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                                    </motion.button>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Additional Circuitry Elements */}
                        <div className="absolute inset-0 pointer-events-none">
                            {/* Connection lines from buttons to center */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                {/* Lines connecting buttons to center */}
                                <line x1="20" y1="40" x2="50" y2="50" stroke="url(#gradient1)" strokeWidth="0.05" opacity="0.3" />
                                <line x1="80" y1="40" x2="50" y2="50" stroke="url(#gradient1)" strokeWidth="0.05" opacity="0.3" />
                                <line x1="20" y1="60" x2="50" y2="50" stroke="url(#gradient1)" strokeWidth="0.05" opacity="0.3" />
                                <line x1="80" y1="60" x2="50" y2="50" stroke="url(#gradient1)" strokeWidth="0.05" opacity="0.3" />
                            </svg>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default OurValue;
