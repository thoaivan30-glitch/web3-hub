"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const AboutIntroSection = () => {
  // Gentle and subtle easing curves for smooth animations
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
        className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 motion-element"
      >
        {/* Title */}
        <div className="text-center pt-8 sm:pt-12 md:pt-14 mb-6 sm:mb-8 md:mb-10 lg:mb-16">
          <motion.h1
            variants={fadeUp}
            className="font-semibold font-poppins text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[40px] leading-tight px-2 mb-4 sm:mb-6 md:mb-8"
          >
            <span className="text-[#D9D9D9]">Welcome to </span>
            <span
              className="bg-gradient-to-r from-[#d98338] to-[#8e1e6c] bg-clip-text text-transparent"
              style={{
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Web3 Hub
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-[#D9D9D9] font-poppins font-normal text-sm sm:text-base md:text-lg lg:text-[20px] max-w-4xl mx-auto px-2 sm:px-4 leading-relaxed"
          >
            Welcome to Web3 Hub, the ultimate destination for all things Web3. Our primary mission is to empower the Web3 community with all the knowledge, resources, and tools they need to succeed in this quickly changing landscape.
          </motion.p>
        </div>

        {/* Text Card + Image  More About Web3 Hub*/}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="relative flex flex-col lg:flex-row items-start lg:items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 md:mb-10 lg:mb-12"
        >
          {/* Left: Text Card */}
          <motion.div
            variants={slideUpCard}
            className="w-full lg:w-[680px] mt-4 sm:mt-6 md:mt-8 lg:mt-10 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl sm:rounded-2xl md:rounded-2xl border border-[#05C3FF] p-4 sm:p-5 md:p-6 lg:p-8 shadow-[0_0_25px_rgba(5,195,255,0.15)] sm:shadow-[0_0_35px_rgba(5,195,255,0.15)] lg:mr-[-60px] relative z-20 group hover:shadow-[0_0_50px_rgba(5,195,255,0.25)] hover:border-[#05C3FF]/60 mx-1 sm:mx-0 flex flex-col justify-center"
          >
            <h1 className="text-[#D9D9D9] mt-2 sm:mt-3 md:mt-4 lg:mt-5 mb-3 sm:mb-4 md:mb-5 lg:mb-5 font-poppins font-semibold text-lg sm:text-xl md:text-2xl lg:text-[30px] xl:text-[30px] leading-tight">
              More About&nbsp;
              <span className="bg-gradient-to-r from-[#d98338] to-[#8e1e6c] bg-clip-text text-transparent">
                Web3 Hub
              </span>
            </h1>
            <p
              className="text-[#D9D9D9] font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1 text-justify"
              style={{ lineHeight: "2", textAlign: "justify" }}
            >
              At Web3 Hub, we understand the transformative potential of Web3.
              We are committed to bringing the best and brightest minds in the industry to one location to help drive innovation and growth.
              With that in mind, we have brought together resources and services from Web3 to help you explore, learn, and connect.
              Our website features a wealth of information on various Web3 topics, including Web3 Apps/Dapps, Web3 Courses, Web3 Domains, Web3 Gaming, and Web3 Jobs.
              We also offer a range of other services to help you get the most out of your Web3 journey, including free AI prompts from talented prompt engineers, top AI tool recommendations, and more.
            </p>
          </motion.div>

          {/* Right: Image */}
          <motion.div 
            variants={slideLeft} 
            className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
          >
            <motion.div 
              className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0"
              whileHover={{ 
                scale: 1.02, 
                transition: { duration: 0.2, ease: easeOutCubic }
              }}
            >
              <Image
                src="/image/about/about-more.png"
                alt="About Us"
                width={620}
                height={494}
                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
              />
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </motion.div>
        </motion.div>


        {/* Image + Text Card    We are proud to provide  */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="relative flex flex-col mt-12 sm:mt-16 md:mt-20 lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
        >
          {/* Left: Image */}
          <motion.div 
            variants={slideLeft} 
            className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
          >
            <div className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0">
              <Image
                src="/image/home/section-1.png"
                alt="Web3 Concept Illustration"
                width={590}
                height={500}
                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
                style={{ objectFit: "cover" }}
              />
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>

          {/* Right: Text Card */}
          <motion.div
            variants={slideUpCard}
            className="w-full lg:w-[678px] bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl border border-[#05C3FF] p-4 sm:p-6 md:p-8 lg:p-10 shadow-[0_0_25px_rgba(5,195,255,0.10)] lg:-ml-24 relative z-10 group hover:shadow-[0_0_50px_rgba(5,195,255,0.15)] hover:border-[#05C3FF]/60 mx-1 sm:mx-0 flex flex-col justify-center min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[450px]"
          >
            <p
              className="text-[#D9D9D9] font-normal font-poppins text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed flex-1"
              style={{
                lineHeight: "1.8",
                textAlign: "justify",
                padding: "4px 8px 4px 8px",
              }}
            >
              We are proud to provide a unique service allowing Web3 Domain website owners to list their websites on our platform and reach a wider audience. Our easy search function ensures that users can find and discover the best Web3 Domain websites in their niche. Web3 Domain website owners can mark their domain for sale and link to specific domain-selling marketplaces such as OpenSea, allowing them to connect with potential buyers and get the best price for their domain. In addition, we offer a range of other services to help you get the most out of your Web3 journey, including free AI prompts from talented prompt engineers, top AI tool recommendations, and more.
            </p>
          </motion.div>
        </motion.div>

        {/* Text Card + Image  At Web3 Hub, we are committed */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="relative flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 md:mb-10 lg:mb-12"
        >
         {/* Right: Text Card */}
         <motion.div
            variants={slideUpCard}
            className="w-full lg:w-[678px] bg-[#0C1033]/95 backdrop-blur-sm rounded-2xl border border-[#05C3FF] p-4 sm:p-6 md:p-8 lg:p-10 shadow-[0_0_25px_rgba(5,195,255,0.10)] lg:-mr-24 relative z-10 group hover:shadow-[0_0_50px_rgba(5,195,255,0.15)] hover:border-[#05C3FF]/60 mx-1 sm:mx-0 flex flex-col justify-center min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[450px]"
          >
            <p
              className="text-[#D9D9D9] font-poppins font-normal text-sm sm:text-base md:text-[17px] lg:text-[17px] leading-relaxed text-justify flex-1 px-2 sm:px-3 pt-2 sm:pt-3"
              style={{ lineHeight: "1.8" }}
            >
              At Web3 Hub, we are committed to providing the highest quality resources and services to the Web3 community. We are a dedicated team of builders looking for important new ways to support and grow the Web3 community as well as remain up-to-date and relevant to the topics we face in this ever-shifting landscape of Web3 development. Whether you&apos;re a seasoned Web3 professional or just starting, Web3 Hub is the ultimate destination for all your Web3 needs. Thank you for choosing Web3 Hub, and we look forward to helping you succeed in this exciting new era of digital innovation.
            </p>
          </motion.div>

          {/* Right: Image */}
          <motion.div 
            variants={slideRight} 
            className="w-full lg:w-1/2 px-1 sm:px-2 md:px-0"
          >
            <div className="relative group w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto lg:mx-0">
              <Image
                src="/image/about/about-commit.png"
                alt="About Us"
                width={620}
                height={494}
                className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-auto"
              />
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>
        </motion.div>


      </motion.div>
    </section>
  );
};

export default AboutIntroSection;
