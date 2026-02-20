"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlinePhone,
  HiChevronDown,
} from "react-icons/hi2";

interface DropdownItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: "Buy",
    dropdown: [
      { label: "Off-Market Properties", href: "/off-market" },
      { label: "House & Land", href: "/house-and-land" },
      { label: "Recently Sold", href: "/sold" },
    ],
  },
  { label: "Sell", href: "/sell" },
  { label: "Rent", href: "/rentals" },
  {
    label: "Suburbs",
    dropdown: [
      { label: "Burpengary", href: "/suburbs/burpengary" },
      { label: "Caboolture", href: "/suburbs/caboolture" },
      { label: "Narangba", href: "/suburbs/narangba" },
      { label: "Morayfield", href: "/suburbs/morayfield" },
      { label: "Deception Bay", href: "/suburbs/deception-bay" },
      { label: "North Lakes", href: "/suburbs/north-lakes" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleDropdownEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(label);
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const toggleMobileAccordion = (label: string) => {
    setMobileAccordion((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white shadow-sm"
        }`}
      >
        {/* Top bar */}
        <div className="hidden lg:block bg-[#1a1a1a] text-white text-sm">
          <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-end gap-6">
            <a
              href="tel:0421992381"
              className="flex items-center gap-1.5 hover:text-[#07BAD1] transition-colors"
            >
              <HiOutlinePhone className="w-3.5 h-3.5" />
              0421 992 381
            </a>
            <a
              href="mailto:info@thomsonpropertygroup.com.au"
              className="hover:text-[#07BAD1] transition-colors"
            >
              info@thomsonpropertygroup.com.au
            </a>
          </div>
        </div>

        {/* Main nav */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Thomson Property Group"
                width={180}
                height={48}
                className="w-[140px] sm:w-[180px] h-auto"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    item.dropdown && handleDropdownEnter(item.label)
                  }
                  onMouseLeave={handleDropdownLeave}
                >
                  {item.dropdown ? (
                    <button
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#07BAD1] transition-colors rounded-md"
                      aria-expanded={openDropdown === item.label}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <HiChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href!}
                      className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#07BAD1] transition-colors rounded-md"
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* Desktop dropdown */}
                  <AnimatePresence>
                    {item.dropdown && openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                      >
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Desktop actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact?type=appraisal"
                className="inline-flex items-center px-5 py-2.5 bg-[#07BAD1] text-white text-sm font-semibold rounded-lg hover:bg-[#07BAD1]/90 transition-colors shadow-sm"
              >
                Get Appraisal
              </Link>
            </div>

            {/* Mobile actions */}
            <div className="flex lg:hidden items-center gap-3">
              <a
                href="tel:0421992381"
                className="p-2 text-[#07BAD1] hover:bg-[#07BAD1]/10 rounded-lg transition-colors"
                aria-label="Call us"
              >
                <HiOutlinePhone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setMobileOpen(true)}
                className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Open menu"
              >
                <HiOutlineBars3 className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[320px] max-w-[85vw] bg-white z-50 lg:hidden shadow-2xl overflow-y-auto"
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <Image
                  src="/logo.png"
                  alt="Thomson Property Group"
                  width={140}
                  height={37}
                  className="w-[120px] h-auto"
                />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <HiOutlineXMark className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile nav */}
              <nav className="px-5 py-4">
                {navItems.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-gray-50 last:border-0"
                  >
                    {item.dropdown ? (
                      <>
                        <button
                          onClick={() => toggleMobileAccordion(item.label)}
                          className="flex items-center justify-between w-full py-3.5 text-base font-medium text-gray-800"
                        >
                          {item.label}
                          <HiChevronDown
                            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                              mobileAccordion === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileAccordion === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 pb-2">
                                {item.dropdown.map((sub) => (
                                  <Link
                                    key={sub.href}
                                    href={sub.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-2.5 text-sm text-gray-600 hover:text-[#07BAD1] transition-colors"
                                  >
                                    {sub.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href!}
                        onClick={() => setMobileOpen(false)}
                        className="block py-3.5 text-base font-medium text-gray-800 hover:text-[#07BAD1] transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="px-5 py-6 border-t border-gray-100 space-y-3">
                <a
                  href="tel:0421992381"
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold text-[#07BAD1] border-2 border-[#07BAD1] rounded-lg hover:bg-[#07BAD1]/5 transition-colors"
                >
                  <HiOutlinePhone className="w-4 h-4" />
                  0421 992 381
                </a>
                <Link
                  href="/contact?type=appraisal"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full py-3 text-sm font-semibold text-white bg-[#07BAD1] rounded-lg hover:bg-[#07BAD1]/90 transition-colors"
                >
                  Get Appraisal
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-[72px] lg:h-[104px]" />
    </>
  );
}
