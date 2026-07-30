import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="relative flex justify-between items-center p-8 max-w-[1440px] w-full mx-auto text-brutalLight">
      {/* Logo */}
      <div className="z-50">
        <h1 className="font-bold text-xl md:text-2xl">ZidanDev</h1>
      </div>

      <nav className="hidden md:flex gap-12 font-semibold text-md">
        <a href="#about" className="hover:underline transition-transform">About</a>
        <a href="#skills" className="hover:underline transition-transform">Skills</a>
        <a href="#projects" className="hover:underline transition-transform">Projects</a>
        <a href="#contact" className="hover:underline transition-transform">Contact</a>
      </nav>

      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden flex flex-col justify-center items-center gap-[6px] w-8 h-8 z-50 focus:outline-none"
        aria-label="Toggle menu"
      >
        {/* Garis atas */}
        <span
          className={`block w-full h-[3px] bg-brutalLight transition-all duration-300 ${
            isOpen ? "rotate-45 translate-y-[9px]" : ""
          }`}
        ></span>
        {/* Garis tengah */}
        <span
          className={`block w-full h-[3px] bg-brutalLight transition-all duration-300 ${
            isOpen ? "opacity-0" : ""
          }`}
        ></span>
        {/* Garis bawah */}
        <span
          className={`block w-full h-[3px] bg-brutalLight transition-all duration-300 ${
            isOpen ? "-rotate-45 -translate-y-[9px]" : ""
          }`}
        ></span>
      </button>

      {isOpen && (
        <div className="absolute top-24 left-8 right-8 bg-white text-brutalDark p-6 border-4 border-brutalDark shadow-[8px_8px_0px_0px_#141414] rounded-2xl flex flex-col gap-6 font-black text-xl z-40 md:hidden">
          <a href="#about" onClick={toggleMenu} className="hover:translate-x-2 transition-transform">About</a>
          <a href="#skills" onClick={toggleMenu} className="hover:translate-x-2 transition-transform">Skills</a>
          <a href="#projects" onClick={toggleMenu} className="hover:translate-x-2 transition-transform">Projects</a>
          <a href="#contact" onClick={toggleMenu} className="hover:translate-x-2 transition-transform">Contact</a>
        </div>
      )}
    </header>
  );
};

export default Header;