"use client"

import Image from "next/image";
import Search from "./Search";
import NavLinks from "./NavLinks";
import Link from "next/link";
import { useState } from "react";
import { ConnectWallet } from "@/common/components/ConnectWallet";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";


const NavbarMobile = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  return (
    <>
      <nav className="bg-white border-gray-200/80 w-full shadow-md backdrop-blur-sm">
        <div className="flex items-center justify-between gap-1 px-2 sm:px-4 py-2">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="cursor-pointer group">
              <div className="relative transition-transform duration-300 group-hover:scale-105" style={{ width: "140px", height: "35px" }}>
                <Image
                  src="/image/logo.png"
                  alt="Web3 Hub Logo"
                  fill
                  className="object-contain drop-shadow-sm"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Connect Wallet - Center */}
          <div className="flex-1 flex justify-center px-1">
            <div className="scale-90 sm:scale-100">
              <ConnectWallet />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
            {/* Search Icon Button */}
            <button
              onClick={toggleSearch}
              className="p-1.5 rounded-lg hover:bg-gray-100 active:scale-95 transition-all duration-200"
              aria-label="Toggle search"
            >
              <IconifyIcon icon="heroicons:magnifying-glass" className="w-6 h-6 text-blue-600" />
            </button>

            {/* Menu Toggle Button */}
            <button
              onClick={toggleMenu}
              className="p-1.5 rounded-lg hover:bg-gray-100 active:scale-95 transition-all duration-200 z-50"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <IconifyIcon icon="heroicons:bars-3" className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 z-50 ${isSearchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        onClick={closeSearch}
      >
        <div
          className={`absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl transition-all duration-300 ${isSearchOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
            }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-800 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Search</h3>
              <button
                onClick={closeSearch}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Close search"
              >
                <IconifyIcon icon="heroicons:x-mark" className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <Search />
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 ${isMenuOpen ? "opacity-50 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        onClick={closeMenu}
      />

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-gradient-to-br from-[#1a1d29] via-[#1f2333] to-[#1a1d29] shadow-2xl transition-all duration-300 ease-out z-50 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full relative">
          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-indigo-500/5 pointer-events-none" />
          
          {/* Sidebar Header */}
          <div className="relative flex items-center justify-between px-6 py-6 border-b border-gray-700/30 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full" />
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Menu
              </h2>
            </div>
            
            {/* Close Button */}
            <button
              onClick={closeMenu}
              className="group p-2 rounded-xl hover:bg-white/10 transition-all duration-200 active:scale-95 hover:rotate-90"
              aria-label="Close menu"
            >
              <IconifyIcon icon="heroicons:x-mark" className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Sidebar Content */}
          <div className="relative flex-1 overflow-y-auto py-6 px-4">
            {/* Navigation Links */}
            <NavLinks />
          </div>


        </div>
      </div>
    </>
  );
};

export default NavbarMobile;