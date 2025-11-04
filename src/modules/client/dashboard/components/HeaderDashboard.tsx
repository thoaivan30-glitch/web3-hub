import IconifyIcon from "@/modules/client/common/components/IconifyIcon";
import Link from "next/link";
import Image from "next/image";

export const HeaderDashboard = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-3 sm:px-4 md:px-6 py-3 md:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 md:gap-6">
        {/* Logo + Search Bar */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6 flex-1 min-w-0">
          {/* Logo */}
          <Link href="/" passHref>
            <div 
              className="cursor-pointer relative flex-shrink-0" 
              style={{ 
                width: "200px", 
                height: "50px",
              }}
            >
              <Image
                src="/image/logo.png"
                alt="Web3 Hub Logo"
                width={152}
                height={35}
                className="rounded object-contain md:w-[200px] md:h-[50px]"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
                priority
              />
            </div>
          </Link>

          {/* Search Bar */}
          <div className="relative flex-1 ml-0 sm:ml-4 md:ml-10 max-w-xl">
            <IconifyIcon 
              icon="lucide:search" 
              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" 
            />
            <input
              type="text"
              placeholder="Search dapps, games, jobs..."
              className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 bg-[#1F2937] border border-gray-200 rounded-lg text-xs sm:text-sm text-gray-200 placeholder:text-[#ADAEBC] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* User Avatar - Right */}
        <div className="flex-shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full overflow-hidden cursor-pointer">
            <Image
              src="/image/avatar-default.png"
              alt="User Avatar"
              width={40}
              height={40}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
