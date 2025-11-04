"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Variants } from "framer-motion";

// FAQ Data Structure
interface FAQItem {
    id: number;
    question: string;
    answer: string;
    color: string;
    hasTable?: boolean;
}

interface FAQSection {
    id: string;
    title: string;
    items: FAQItem[];
}

const faqSections: FAQSection[] = [
    {
        id: "web3-hub",
        title: "Web3 Hub",
        items: [
            {
                id: 1,
                question: "What is Web3 Hub?",
                answer: "Web3 Hub is a website that provides information on all things Web3, including Web3 Apps/Dapps, Web3 Courses, Web3 Domains, Web3 Gaming, and Web3 Jobs. Web 3 Hub also offer a Web3 blog, Web3 news, a list of top AI tools and Free AI Prompts provided by creative AI Prompt Engineers. The Web3 Hub portal is dedicated to offering a website listing service for owners of Web3 domain websites. Given that the content of such websites is hosted on peer-to-peer networks like IPFS, major search engines like Bing, Google and Yahoo find it challenging to index these sites. By utilizing the Web3 Hub platform, Web3 domain website owners can list their Web3 sites, making them more easily discoverable to users who are interested in the decentralized Web3 space.",
                color: "#90266A"
            },
            {
                id: 2,
                question: "What kind of information is available on Web3 Hub?",
                answer: "Web3 Hub provides comprehensive information about Web3 applications, courses, domains, gaming opportunities, and job listings. We also feature a Web3 blog with the latest news, curated AI tools, and free AI prompts from creative engineers. Our platform serves as a discovery hub for Web3 domain websites that may not be easily indexed by traditional search engines.",
                color: "#90266A"
            },
            {
                id: 3,
                question: "Can I list my Web3 domain website on Web3 Hub?",
                answer: "Yes! Web3 Hub is specifically designed to help Web3 domain website owners list their sites for better discoverability. Since Web3 content hosted on peer-to-peer networks like IPFS can be challenging for major search engines to index, our platform provides an alternative discovery method for users interested in the decentralized Web3 space.",
                color: "#90266A"
            },
            {
                id: 4,
                question: "Is Web3 Hub affiliated with any specific Web3 technology or company?",
                answer: "Web3 Hub is an independent platform that aims to provide unbiased information about the Web3 ecosystem. We are not affiliated with any specific Web3 technology or company, allowing us to present a comprehensive and neutral view of the decentralized web landscape.",
                color: "#90266A"
            },
            {
                id: 5,
                question: "How can I stay updated on the latest Web3 news and Web3 developments?",
                answer: "You can stay updated by regularly visiting our Web3 blog and news section, subscribing to our newsletter, or following our social media channels. We curate the latest developments in Web3 technology, DeFi, NFTs, blockchain gaming, and other decentralized applications to keep our community informed.",
                color: "#90266A"
            },
            {
                id: 6,
                question: "What are the fees for listing a Web3 Domain Website on the Web3 Hub portal?",
                answer: "The costs are as follows (USD)",
                color: "#90266A",
                hasTable: true
            }
        ]
    },
    {
        id: "ai-prompts",
        title: "AI Prompts",
        items: [
            {
                id: 7,
                question: "How do I contact prompt engineers for custom AI prompts?",
                answer: "You can contact prompt engineers through the information provided on our Free AI Prompts Page. They offer custom-made AI prompts tailored to your specific needs. Simply visit the page and reach out to them directly for personalized prompt engineering services.",
                color: "#90266A"
            },
            {
                id: 8,
                question: "How can I add a Free AI Prompt to the list?",
                answer: "To add your free AI prompt to our list, please contact us through our Contact Form or via email. We review all submissions to ensure quality and relevance for our community. Include details about your prompt, its use case, and any relevant information that would help users understand its purpose.",
                color: "#90266A"
            }
        ]
    },
    {
        id: "general",
        title: "General FAQs",
        items: [
            {
                id: 9,
                question: "What is the meaning of Web 3.0 and how is it different from previous versions of the web?",
                answer: "Web 3.0 is the next generation of the internet, aiming to be more intelligent, connected, and decentralized. Unlike Web 1.0 (static pages) and Web 2.0 (social media and user-generated content), Web 3.0 utilizes technologies like AI, blockchain, and IoT to create a more autonomous and intelligent web experience. It emphasizes decentralization, user ownership of data, and peer-to-peer interactions without intermediaries.",
                color: "#90266A"
            },
            {
                id: 10,
                question: "What is the primary objective of Web 3.0?",
                answer: "The primary objective of Web 3.0 is to create a more decentralized, intelligent, and user-centric internet. It aims to give users greater control over their data, enable direct peer-to-peer interactions without intermediaries, and leverage AI and blockchain technologies to create more autonomous and efficient online experiences.",
                color: "#90266A"
            },
            {
                id: 11,
                question: "How will Web 3.0 impact the future of the internet?",
                answer: "Web 3.0 will fundamentally transform the internet by introducing decentralization, enhanced privacy, and user ownership. It will enable new business models, reduce dependency on tech giants, and create more transparent and secure online interactions. Technologies like blockchain, AI, and IoT will work together to create a more intelligent and autonomous web ecosystem.",
                color: "#90266A"
            },
            {
                id: 12,
                question: "Could you explain what Web 3.0 is and provide some examples?",
                answer: "Web 3.0 is the evolution of the internet that combines decentralization, AI, and blockchain technologies. Examples include decentralized applications (dApps) like Uniswap for trading, Brave Browser for privacy-focused browsing, IPFS for decentralized storage, and NFTs for digital ownership. These technologies enable users to interact directly without intermediaries and maintain greater control over their digital assets.",
                color: "#90266A"
            },
            {
                id: 13,
                question: "Could you explain some real-life applications or use cases of Web3?",
                answer: "Real-life Web3 applications include decentralized finance (DeFi) platforms for lending and borrowing, NFT marketplaces for digital art and collectibles, blockchain-based gaming with true ownership of in-game assets, decentralized social media platforms, supply chain tracking, identity verification systems, and decentralized storage solutions. These applications leverage blockchain technology to create more transparent, secure, and user-controlled digital experiences.",
                color: "#90266A"
            },
            {
                id: 14,
                question: "Could you explain the potential impact of Web3 on the world?",
                answer: "Web3 has the potential to democratize access to financial services, create new economic models, increase transparency in various industries, and give users more control over their digital identities and data. It could reduce the power of tech monopolies, enable peer-to-peer transactions without intermediaries, and create new opportunities for creators and entrepreneurs worldwide. However, it also faces challenges like scalability, regulatory uncertainty, and the need for better user education.",
                color: "#90266A"
            }
        ]
    }
];

const FAQsIntroSection = () => {
    // State for managing which FAQ item is expanded
    const [expandedItem, setExpandedItem] = useState<number | null>(1); // First item of first section expanded by default

    // Function to toggle FAQ item
    const toggleFAQ = (id: number) => {
        setExpandedItem(expandedItem === id ? null : id);
    };

    // Smooth easing curve - đơn giản hóa
    const easeOutCubic = [0.25, 0.46, 0.45, 0.94] as const;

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

    const fadeUp: Variants = {
        hidden: {
            opacity: 0,
            y: 15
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


    const slideUpCard: Variants = {
        hidden: {
            opacity: 0,
            y: 15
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

    const scaleIn: Variants = {
        hidden: {
            opacity: 0
        },
        show: {
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: easeOutCubic
            },
        },
    };

    const slideInFromRight: Variants = {
        hidden: {
            opacity: 0,
            x: 15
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
        <section className="relative w-screen max-w-none min-h-screen flex flex-col overflow-hidden">
            {/* ✅ Background Image luôn hiển thị (không bị animate) */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/image/home/Web3IntroSection.png"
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
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50 sm:from-black/30 sm:via-transparent sm:to-black/40" />
            </div>

            {/* ✅ Nội dung có animation */}
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{
                    once: true,
                    amount: 0.15
                }}
                variants={container}
                className="w-full motion-element flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pt-16 sm:pt-20 md:pt-24 lg:pt-32"
            >
                {/* FAQ Content Container with semi-transparent background */}
                <motion.div
                    variants={fadeUp}
                    className="w-full rounded-2xl sm:rounded-3xl text-center flex flex-col justify-center gap-3 sm:gap-4 md:gap-5 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-8 sm:py-10 md:py-12 lg:py-16"
                    style={{
                        backgroundColor: '#0C1033D1',
                        backdropFilter: 'blur(3px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        minHeight: '280px',
                    }}
                >
                    {/* Title */}
                    <motion.h1
                        variants={fadeUp}
                        className="text-xl sm:text-2xl md:text-3xl lg:text-[33px] font-inter font-bold text-white leading-tight"
                    >
                        Frequently Ask questions
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        variants={fadeUp}
                        className="text-center font-light text-sm sm:text-base md:text-lg lg:text-[22.29px] leading-6 sm:leading-7 md:leading-8 lg:leading-[41px] tracking-normal text-gray-200"
                    >
                        Welcome to our FAQ page! We have provided a list of the most asked questions Web3 Hub receives to help you find the answers you need quickly and easily.
                    </motion.p>

                    {/* Contact Information */}
                    <motion.p
                        variants={fadeUp}
                        className="text-center font-light text-sm sm:text-base md:text-lg lg:text-[22.29px] leading-6 sm:leading-7 md:leading-8 lg:leading-[41px] tracking-normal text-gray-200"
                    >
                        If the FAQs sections below, does not contain the information you are looking for, please
                        kindly get in touch with us{' '}
                        <a
                            href="mailto:contact@web3hub.com"
                            className="text-[#c837ab] hover:text-pink-300 underline underline-offset-4 transition-colors duration-300 font-medium"
                        >
                            via email
                        </a>
                        {' '}or through the{' '}
                        <a
                            href="/contact"
                            className="text-[#c837ab] hover:text-pink-300 underline underline-offset-4 transition-colors duration-300 font-medium"
                        >
                            Contact Form
                        </a>
                    </motion.p>
                </motion.div>
            </motion.div>
            <motion.h1
                initial="hidden"
                whileInView="show"
                viewport={{
                    once: true,
                    amount: 0.2
                }}
                variants={slideInFromRight}
                className="text-center text-[#D9D9D9] font-poppins text-lg sm:text-xl md:text-2xl lg:text-[29px] font-medium mt-6 sm:mt-8 mb-8 sm:mb-12 px-4"
            >
                We are always happy to help and answer <br className="hidden sm:block" /> any questions you may have.
            </motion.h1>

            {/* FAQ Sections Container */}
            <div className="w-full max-w-[1065px] font-poppins mx-auto px-4 sm:px-6 md:px-8 pb-12 sm:pb-16 md:pb-20 space-y-12 sm:space-y-14 md:space-y-16">
                {faqSections.map((section) => (
                    <motion.div
                        key={section.id}
                        initial="hidden"
                        whileInView="show"
                        viewport={{
                            once: true,
                            amount: 0.15
                        }}
                        variants={container}
                        className="space-y-6 sm:space-y-7 md:space-y-8"
                    >
                        {/* Section Header Card */}
                        <motion.div
                            variants={scaleIn}
                            className="bg-[#23305C] mb-8 rounded-xl w-full sm:w-[340px] h-auto sm:h-[86px] px-4 sm:px-6 md:px-8 py-4 sm:py-6"
                        >
                            <div className="flex items-center justify-center gap-3">
                                <h3 className="text-white text-xl sm:text-2xl md:text-[30px] font-medium">{section.title}</h3>
                            </div>
                        </motion.div>

                        {/* Dynamic FAQ Items */}
                        {section.items.map((faq) => {
                            const isExpanded = expandedItem === faq.id;

                            return (
                                <motion.div
                                    key={faq.id}
                                    variants={slideUpCard}
                                    className="bg-[#23305C] rounded-xl overflow-hidden transition-all duration-200 cursor-pointer hover:bg-[#2a3a66]"
                                    style={{
                                        border: '1px solid rgba(255, 255, 255, 0.1)'
                                    }}
                                    onClick={() => toggleFAQ(faq.id)}
                                >
                                    <div className="flex items-start justify-between px-4 sm:px-6 md:px-8 py-5 sm:py-6 md:py-7">
                                        <div className="flex items-start gap-3 sm:gap-4 flex-1">
                                            <div
                                                className="w-4 h-4 sm:w-5 sm:h-5 rounded-full mt-1 sm:mt-1.5 flex-shrink-0"
                                                style={{ backgroundColor: faq.color }}
                                            ></div>
                                            <span className="text-white font-poppins font-medium text-sm sm:text-base md:text-lg lg:text-[19px] pr-2 sm:pr-4">
                                                {faq.question}
                                            </span>
                                        </div>
                                        <svg
                                            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white flex-shrink-0 mt-0.5 transition-transform duration-200"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>

                                    {/* Expandable Answer Section */}
                                    <div
                                        className="overflow-hidden transition-all duration-300"
                                        style={{
                                            height: isExpanded ? 'auto' : 0,
                                            opacity: isExpanded ? 1 : 0
                                        }}
                                    >
                                        <div className="px-4 sm:px-6 md:px-8 pb-6 sm:pb-8 pl-8 sm:pl-12 md:pl-[60px] pr-4 sm:pr-6 md:pr-[60px] pt-2">
                                            <p className="text-[#FFFFFFBD] text-justify text-sm sm:text-base md:text-[15px] leading-7 sm:leading-8 md:leading-[32px] font-medium mb-6 sm:mb-8">
                                                {faq.answer}
                                            </p>

                                            {/* Pricing Table */}
                                            {faq.hasTable && (
                                                <div className="mt-6 sm:mt-8">
                                                    {/* Mobile/Tablet Card Layout */}
                                                    <div className="block sm:hidden space-y-4">
                                                        <div className="bg-[#1a2444] rounded-lg p-5">
                                                            <h4 className="text-white font-medium text-sm mb-4">Monthly Pricing</h4>
                                                            <div className="space-y-3">
                                                                <div className="flex justify-between text-white text-xs">
                                                                    <span>1 Month:</span>
                                                                    <span>$4.99</span>
                                                                </div>
                                                                <div className="flex justify-between text-white text-xs">
                                                                    <span>3 Months:</span>
                                                                    <span>$12.50</span>
                                                                </div>
                                                                <div className="flex justify-between text-white text-xs">
                                                                    <span>6 Months:</span>
                                                                    <span>$19.99</span>
                                                                </div>
                                                                <div className="flex justify-between text-white text-xs">
                                                                    <span>12 Months:</span>
                                                                    <span>$34.98</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="bg-[#1a2444] rounded-lg p-5">
                                                            <h4 className="text-white font-medium text-sm mb-4">Long-term Pricing</h4>
                                                            <div className="space-y-3">
                                                                <div className="flex justify-between text-white text-xs">
                                                                    <span>2 Years:</span>
                                                                    <span>$57</span>
                                                                </div>
                                                                <div className="flex justify-between text-white text-xs">
                                                                    <span>3 Years:</span>
                                                                    <span>$79.00</span>
                                                                </div>
                                                                <div className="flex justify-between text-white text-xs">
                                                                    <span>5 Years:</span>
                                                                    <span>$97</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Desktop Table Layout */}
                                                    <div className="hidden sm:block overflow-x-auto">
                                                        <table className="w-full border-collapse min-w-[600px]">
                                                            <thead>
                                                                <tr>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">Duration</th>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">Per month (USD)</th>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">3-months (USD)</th>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">6-months (USD)</th>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">12-months (USD)</th>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">2-Years (USD)</th>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">3-Years (USD)</th>
                                                                    <th className="bg-[#1a2444] text-white text-left py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">5-Years (USD)</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] font-medium text-xs sm:text-[14px]">Price</td>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] text-xs sm:text-[14px]">$4.99</td>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] text-xs sm:text-[14px]">$12.50</td>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] text-xs sm:text-[14px]">$19.99</td>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] text-xs sm:text-[14px]">$34.98</td>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] text-xs sm:text-[14px]">$57</td>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] text-xs sm:text-[14px]">$79.00</td>
                                                                    <td className="bg-[#1a2444]/50 text-white py-3 px-2 sm:px-4 border border-[#2a3a66] text-xs sm:text-[14px]">$97</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>

                                                    <p className="text-[#FFFFFFBD] text-xs sm:text-sm md:text-[14px] leading-6 sm:leading-7 md:leading-[26px] font-medium mt-6 sm:mt-8">
                                                        If you wish to feature your listing and show up as one of the top 3 in one category, the additional cost will be USD$9.99 per week.
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default FAQsIntroSection;
