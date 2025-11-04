"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";

const Footer = () => {
  const [message, setMessage] = useState("");
  const maxLength = 200;

  return (
    <footer className="bg-[#0A0D28] text-white py-8 px-4 sm:py-10 sm:px-6 lg:px-10 xl:px-12 border-t border-[#241C57] overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 items-start text-center sm:text-left">
        {/* LEFT */}
        <div className="flex flex-col items-center sm:items-start">
          <Link
            href="/"
            className="flex items-center mb-3 cursor-pointer"
            tabIndex={0}
          >
            <Image
              src="/image/logo-icon.png"
              alt="WEB3Hub Logo"
              width={62}
              height={44}
              className="w-12 h-9 sm:w-[62px] sm:h-[44px]"
            />
            <h2 className="text-lg sm:text-xl font-inter text-[#FFFFFFCC] font-bold ml-2">
              WEB3Hub
            </h2>
          </Link>

          <p className="font-roboto mt-4 sm:mt-5 text-gray-300 text-sm sm:text-[14px] leading-relaxed max-w-xs sm:max-w-sm text-center sm:text-left">
            Claim Your Stake in the Future of Web3: Build Your Presence with
            Web3 Domain Websites Today!
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-5 justify-center sm:justify-start flex-wrap">
            {[
              { src: "/image/footer/logos_facebook.png", alt: "Facebook" },
              { src: "/image/footer/logos_twitter.png", alt: "Twitter" },
              { src: "/image/footer/skill-icons_linkedin.png", alt: "LinkedIn" },
              { src: "/image/footer/skill-icons_instagram.png", alt: "Instagram" },
              { src: "/image/footer/logos_youtube-icon.png", alt: "YouTube" },
              { src: "/image/footer/logos_tiktok-icon.png", alt: "TikTok" },
            ].map((icon, index) => (
              <div
                key={index}
                className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200"
              >
                <Image
                  src={icon.src}
                  alt={icon.alt}
                  width={24}
                  height={24}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
            ))}
          </div>

          {/* COPYRIGHT */}
          <div className="mt-6 sm:mt-8 lg:mt-10 text-xs font-roboto text-gray-400 text-center sm:text-left">
            © 2023 WEB3 HUB — ALL RIGHTS RESERVED
          </div>
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center text-center">
          <h3
            className="font-inter font-bold text-xl sm:text-[24px] leading-[100%] text-[#FFFFFFCC] mb-4 sm:mb-5"
            style={{
              letterSpacing: "0%",
              verticalAlign: "middle",
            }}
          >
            Company
          </h3>
          <ul className="flex flex-col font-normal gap-2 text-sm sm:text-[14px] font-roboto text-[#C9C9C9]">
            {[
              "About",
              "Contact",
              "Blog",
              "FAQ",
              "Terms & Conditions",
              "Find a Web3 Domain Website",
              "List a Web3 Domain Website",
            ].map((item, index) => (
              <li key={index} className="hover:translate-x-1 transition-transform duration-200">
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200 block py-1"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-start w-full sm:col-span-2 lg:col-span-1">
          <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-[#FFFFFFCC]">Feedback</h3>
          <form className="w-full max-w-sm sm:max-w-md lg:max-w-sm space-y-3 sm:space-y-4">
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full bg-[#23305C] text-sm p-3 rounded-xl outline-none focus:ring-1 focus:ring-indigo-400 border border-transparent hover:border-indigo-400/30 transition-colors"
            />
            <div className="relative">
              <textarea
                placeholder="Message..."
                required
                className="w-full bg-[#23305C] text-sm p-3 rounded-xl outline-none focus:ring-1 focus:ring-indigo-400 resize-none border border-transparent hover:border-indigo-400/30 transition-colors"
                rows={4}
                maxLength={maxLength}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <span className="absolute bottom-2 right-3 text-xs text-gray-400">
                {message.length}/{maxLength}
              </span>
            </div>

            <div className="flex justify-center sm:justify-end">
              <button
                type="submit"
                className="flex items-center w-full sm:w-[147px] h-[48px] justify-center gap-2 bg-[#1D234D] hover:bg-[#252A55] py-2 rounded-xl transition group"
              >
                Send
                <IconifyIcon
                  icon="mdi:send"
                  width="18"
                  className="text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
