import Image from "next/image";
import Search from "./Search";
import NavLinks from "./NavLinks";
import Button from "./Button";
import Link from "next/link";
import { ConnectWallet } from "@/common/components/ConnectWallet";

const NavbarDesktop = () => {
  return (
    <nav className="bg-white border-b border-gray-300 w-full">
      <div className="w-full px-12 py-3">
        <div className="w-full mx-auto flex items-center justify-between gap-4">
          {/* Logo + Search */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link href="/" passHref>
              <div
                className="cursor-pointer relative"
                style={{ width: "170px", height: "42px" }}
              >
                <Image
                  src="/image/logo.png"
                  alt="Web3 Hub Logo"
                  width={170}
                  height={42}
                  className="object-contain"
                  priority
                />
              </div>
            </Link>

            <div className="w-[330px] h-[36px]">
              <Search />
            </div>
          </div>

          {/* NavLinks ở giữa */}
          <div className="flex-1 flex justify-center">
            <div className="hidden mb-2 xl:flex">
              <NavLinks />
            </div>
          </div>

          {/* Button + ConnectWallet bên phải */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button />
            <ConnectWallet />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarDesktop;
