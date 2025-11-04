"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useState, FormEvent } from "react";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";

const FaqBanner = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const easing = [0.39, 0.575, 0.565, 1] as const;

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easing } },
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation: Check if search query is empty
    if (!searchQuery.trim()) {
      setError("Please enter a search term");
      return;
    }

    // Validation: Check minimum length
    if (searchQuery.trim().length < 2) {
      setError("Search term must be at least 2 characters");
      return;
    }

    // Validation: Check maximum length
    if (searchQuery.length > 100) {
      setError("Search term is too long (max 100 characters)");
      return;
    }

    // Validation: Check for valid characters (optional)
    const validPattern = /^[a-zA-Z0-9\s\-\_\?\.\,]+$/;
    if (!validPattern.test(searchQuery)) {
      setError("Please use only letters, numbers, and basic punctuation");
      return;
    }

    // If validation passes, perform search
    setIsSearching(true);

    // TODO: Implement actual search logic here
    console.log("Searching for:", searchQuery);

    // Simulate search delay
    setTimeout(() => {
      setIsSearching(false);
      // Navigate to search results or filter FAQs
      // router.push(`/faqs?search=${encodeURIComponent(searchQuery)}`);
    }, 500);
  };

  const handleInputChange = (value: string) => {
    setSearchQuery(value);
    // Clear error when user starts typing
    if (error) {
      setError("");
    }
  };

  const handleVoiceSearch = () => {
    // TODO: Implement voice search functionality
    console.log("Voice search activated");
    alert("Voice search feature coming soon!");
  };

  return (
    <section className="relative w-screen min-h-[500px] sm:min-h-[520px] md:min-h-[580px] lg:min-h-[650px] xl:min-h-[700px] overflow-hidden flex items-center justify-center">
      {/* Background image */}
      <Image
        src="/image/FAQs/banner-faqs.png"
        alt="FAQ Background"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-16 lg:py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 items-center gap-6 sm:gap-8 md:gap-10 lg:gap-16 xl:gap-20">
          {/* Left: Text content */}
          <motion.div
            variants={fadeUp}
            className="text-center md:text-left text-white flex flex-col justify-center order-2 md:order-1 md:pr-4 lg:pr-8"
          >
            <h2 className="font-bold font-poppins text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight">
              What Can We Help <br className="hidden sm:block md:hidden lg:block" /> You With ?
            </h2>

            <p className="text-white mt-4 sm:mt-6 md:mt-7 lg:mt-10 xl:mt-12 font-semibold font-poppins tracking-wide text-lg sm:text-xl md:text-2xl lg:text-3xl">
              SEARCH FOR ANSWER
            </p>

            {/* Search form */}
            <form onSubmit={handleSearch} className="mt-6 sm:mt-8 md:mt-9 lg:mt-10 xl:mt-12 w-full max-w-full sm:max-w-[400px] md:max-w-[420px] lg:max-w-[450px] xl:max-w-[480px]">
              <div className={`flex items-center h-[44px] sm:h-[48px] md:h-[52px] lg:h-[56px] w-full bg-white rounded-full shadow-lg overflow-hidden transition-all ${error ? 'ring-2 ring-red-500' : ''
                }`}>
                <button
                  type="submit"
                  disabled={isSearching}
                  className="bg-[#1D458D] h-[44px] sm:h-[48px] md:h-[52px] lg:h-[56px] rounded-l-full pl-3 sm:pl-4 md:pl-5 lg:pl-6 pr-2 sm:pr-3 md:pr-4 py-2 sm:py-2.5 md:py-3 flex items-center gap-1 sm:gap-2 hover:bg-[#153a75] transition disabled:opacity-50 disabled:cursor-not-allowed min-w-fit touch-manipulation"
                >
                  <IconifyIcon
                    icon={isSearching ? "mdi:loading" : "mdi:magnify"}
                    className={`text-white text-lg sm:text-xl md:text-2xl lg:text-2xl ${isSearching ? 'animate-spin' : ''}`}
                  />
                  <span className="text-white font-medium text-xs sm:text-sm md:text-base whitespace-nowrap hidden xs:block">
                    Search
                  </span>
                </button>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="Type your question..."
                  maxLength={100}
                  disabled={isSearching}
                  className="flex-1 px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-2.5 md:py-3 text-gray-700 text-sm sm:text-base md:text-lg placeholder:text-gray-400 outline-none disabled:bg-gray-50 disabled:cursor-not-allowed touch-manipulation"
                  aria-label="Search FAQs"
                  aria-invalid={!!error}
                  aria-describedby={error ? "search-error" : undefined}
                />
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  disabled={isSearching}
                  className="text-[#666666] w-10 sm:w-12 md:w-14 lg:w-16 h-[44px] sm:h-[48px] md:h-[52px] lg:h-[56px] flex items-center justify-center mr-1 hover:text-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
                  aria-label="Voice search"
                >
                  <IconifyIcon icon="mdi:microphone" className="text-lg sm:text-xl md:text-2xl lg:text-2xl" />
                </button>
              </div>

              {/* Error message */}
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  id="search-error"
                  className="text-red-200 text-xs sm:text-sm md:text-base mt-2 font-medium"
                  role="alert"
                >
                  {error}
                </motion.p>
              )}

              {/* Character count (optional) */}
              {searchQuery.length > 80 && (
                <p className="text-white/70 text-xs sm:text-sm mt-1 text-right">
                  {searchQuery.length}/100
                </p>
              )}
            </form>
          </motion.div>

          {/* Right: Illustration */}
          <motion.div
            variants={fadeUp}
            className="flex justify-center md:justify-end relative order-1 md:order-2 md:pl-4 lg:pl-8"
          >
            <Image
              src="/image/FAQs/FAQs-icon-banner.png"
              alt="FAQ Illustration"
              width={700}
              height={600}
              className="w-[280px] sm:w-[350px] md:w-[400px] lg:w-[500px] xl:w-[600px] h-auto max-h-[300px] sm:max-h-[350px] md:max-h-[400px] lg:max-h-[471px] xl:max-h-[520px] object-contain drop-shadow-2xl"
              priority
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default FaqBanner;