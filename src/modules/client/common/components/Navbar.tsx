import NavbarDesktop from "./Navbar/NavbarDesktop";
import NavbarMobile from "./Navbar/NavbarMobile";

const Navbar = () => {
  return (
    <>
      {/* Desktop Navbar - Hidden on mobile */}
      <div className="hidden md:block">
        <NavbarDesktop />
      </div>
      
      {/* Mobile Navbar - Hidden on desktop */}
      <div className="block md:hidden">
        <NavbarMobile />
      </div>
    </>
  );
};

export default Navbar;
