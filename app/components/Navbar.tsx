
"use client";

import Link from "next/link";
import { useState } from "react";
import CustomButton from "./CustomButton";
import {
  FaCar,
  FaBars,
  FaXmark,
} from "react-icons/fa6";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Cars", href: "/#cars" },
    { name: "About Us", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className="absolute top-0 left-0 z-50 w-full bg-gray-900 shadow-lg">
      <nav className="relative max-w-[1440px] h-[76px] mx-auto flex justify-between items-center px-5 sm:px-10 lg:px-16">

        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2 shrink-0"
        >
          <FaCar className="text-3xl text-gray-200" />

          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-200 tracking-tight">
              Car <span className="text-primary-blue">Rental</span>
            </h1>

            <p className="text-[9px] sm:text-[10px] font-semibold tracking-[2px] text-gray-500 uppercase">
              Drive Your Journey
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-400 hover:text-primary-blue font-semibold transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden lg:flex items-center gap-3">
          <CustomButton
            title="Sign In"
            containerStyles="text-gray-200 font-semibold px-5 py-3 hover:text-primary-blue transition-colors cursor-pointer"
          />

          <CustomButton
            title="Sign Up"
            containerStyles="text-gray-300 font-semibold px-7 py-3  hover:text-primary-blue transition-all cursor-pointer"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden flex items-center justify-center w-11 h-11 rounded-lg text-gray-200 hover:bg-white/10 transition-colors"
        >
          {menuOpen ? (
            <FaXmark className="text-2xl" />
          ) : (
            <FaBars className="text-2xl" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-gray-900 border-t border-gray-700 shadow-xl transition-all duration-300 ${
          menuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-6 py-5 gap-5">

          {/* Mobile Links */}
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="text-gray-300 font-semibold hover:text-primary-blue transition-colors py-1"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Authentication */}
          <div className="flex flex-col gap-3 pt-4 border-t border-gray-700">
            <div onClick={closeMenu}>
              <CustomButton
                title="Sign In"
                containerStyles="text-gray-200 font-semibold py-3 hover:text-primary-blue transition-colors cursor-pointer"
              />
            </div>

            <div onClick={closeMenu}>
              <CustomButton
                title="Sign Up"
                containerStyles="text-gray-300 font-semibold py-3  hover:bg-green-700 transition-all cursor-pointer"
              />
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
