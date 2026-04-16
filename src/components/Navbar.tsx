import { useState } from "react";
import type { Page } from "../App";

interface NavbarProps {
  currentPage: Page;
  navigate: (page: Page) => void;
}

const navLinks: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "Shop", page: "shop" },
  { label: "About", page: "about" },
  { label: "Gallery", page: "gallery" },
  { label: "Contact", page: "contact" },
];

export default function Navbar({ currentPage, navigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: Page) => {
    navigate(page);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => handleNav("home")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <span className="text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-rose-400 transition-colors duration-300">
            Wig<span className="text-rose-400">man</span>
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, page }) => (
            <li key={page}>
              <button
                onClick={() => handleNav(page)}
                className={`text-sm font-medium transition-colors duration-200 pb-0.5 border-b-2 cursor-pointer ${
                  currentPage === page
                    ? "text-rose-400 border-rose-400"
                    : "text-neutral-600 border-transparent hover:text-rose-400 hover:border-rose-300"
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav("shop")}
            className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-rose-400 text-white text-sm font-medium hover:bg-rose-500 transition-colors duration-200 cursor-pointer"
          >
            Shop Now
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-neutral-800 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-neutral-800 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-neutral-800 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}
      >
        <ul className="bg-white border-t border-neutral-100 px-4 py-4 flex flex-col gap-1">
          {navLinks.map(({ label, page }) => (
            <li key={page}>
              <button
                onClick={() => handleNav(page)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  currentPage === page
                    ? "bg-rose-50 text-rose-400"
                    : "text-neutral-700 hover:bg-neutral-50 hover:text-rose-400"
                }`}
              >
                {label}
              </button>
            </li>
          ))}
          <li className="mt-2">
            <button
              onClick={() => handleNav("shop")}
              className="w-full text-center px-4 py-3 rounded-full bg-rose-400 text-white text-sm font-medium hover:bg-rose-500 transition-colors duration-200 cursor-pointer"
            >
              Shop Now
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
