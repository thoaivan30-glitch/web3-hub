"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";

const navLinks = [
  { 
    label: "Web3 Websites", 
    href: "/web3-websites",
    icon: "heroicons:globe-alt"
  },
  { 
    label: "About", 
    href: "/about",
    icon: "heroicons:information-circle"
  },
  { 
    label: "FAQs", 
    href: "/faqs",
    icon: "heroicons:question-mark-circle"
  },
  { 
    label: "Useful", 
    href: "/useful",
    icon: "heroicons:sparkles"
  },
  { 
    label: "Blog", 
    href: "/blog",
    icon: "heroicons:newspaper"
  },
  { 
    label: "Login", 
    href: "/sign-in",
    icon: "heroicons:arrow-right-on-rectangle"
  },
  { 
    label: "Contact", 
    href: "/contact",
    icon: "heroicons:envelope"
  },
];

const NavLinks = () => {
  const pathname = usePathname();

  return (
    <div
      className="flex gap-4 lg:gap-6 font-light xl:gap-10 text-gray-800 text-sm lg:text-base tracking-wide font-poppins
      md:flex-row flex-col md:items-center items-stretch xl:w-full xl:justify-between"
    >
      {navLinks.map(({ label, href, icon }) => {
        const isActive =
          href === "/" ? pathname === href : pathname.startsWith(href);

        return (
          <Link
            key={label}
            href={href}
            className={`transition-all duration-200 whitespace-nowrap font-medium
              md:px-0 md:pb-1 px-0 py-4 rounded-lg md:rounded-none
              md:hover:underline md:hover:underline-offset-4
              group relative
              ${
                isActive
                  ? "text-white md:text-[#1E77B8] font-semibold md:underline md:underline-offset-4 md:bg-transparent"
                  : "text-gray-300 hover:text-white md:text-gray-700 md:hover:text-blue-600 md:hover:bg-transparent hover:bg-gray-700/30"
              }`}
            aria-current={isActive ? "page" : undefined}
          >
            <span className="flex items-center gap-3 text-base md:text-sm lg:text-base">
              {/* Icon - only show on mobile */}
              <span className="md:hidden">
                <IconifyIcon icon={icon} className="w-5 h-5" />
              </span>
              {label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default NavLinks;
