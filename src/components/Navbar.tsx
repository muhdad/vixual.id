"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from 'next/image';

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Portfolio", href: "/portfolio" },
    { label: "Services", href: "/#services" },
    { label: "Meet The Team", href: "/team" },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#FFFDF5]/60 backdrop-blur-lg border-b border-vixual-dark/10 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-8 py-5 flex justify-between items-center">
        {/* LOGO */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/">
            {/* Menggunakan komponen Image dari Next.js */}
            <Image
              src="/logo.png" // Path relatif ke folder /public
              alt="Vixual Logo"
              width={200} // Ganti dengan lebar logo yang diinginkan
              height={40} // Ganti dengan tinggi logo yang diinginkan
              priority // Opsional: Untuk memuat gambar lebih cepat di atas lipatan (above-the-fold)
            />
          </Link>
        </motion.div>

        {/* HAMBURGER MENU - Mobile Only */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 relative z-50"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-vixual-dark mb-1.5 transition-all"
          />
          <motion.span
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-vixual-dark mb-1.5 transition-all"
          />
          <motion.span
            animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-vixual-dark transition-all"
          />
        </button>

        {/* MENU TENGAH - Desktop */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-10 font-bold text-sm tracking-widest uppercase text-vixual-darborder-vixual-dark"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="relative group overflow-hidden py-1"
              >
                <span
                  className={`transition block ${
                    isActive ? "text-vixual-red" : "hover:text-vixual-red"
                  }`}
                >
                  {item.label}
                </span>

                {/* Garis bawah animasi */}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-vixual-red transition-transform duration-300 
                                    ${
                                      isActive
                                        ? "translate-x-0"
                                        : "-translate-x-full group-hover:translate-x-0"
                                    }`}
                ></span>
              </Link>
            );
          })}
        </motion.div>

        {/* TOMBOL INTERAKTIF - Hidden on mobile */}
        <Link href="#contact" className="hidden md:block">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#a01e1e" }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            className="bg-vixual-red text-white px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg hover:shadow-red-500/20"
          >
            Start Project
          </motion.button>
        </Link>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#FFFDF5] border-t border-vixual-dark/10"
          >
            <div className="container mx-auto px-8 py-6 flex flex-col gap-4">
              {navLinks.map((item, index) => {
                const isActive = pathname === item.href;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className={`block text-lg font-bold uppercase tracking-widest py-2 transition-colors ${
                        isActive
                          ? "text-vixual-red"
                          : "text-vixual-dark hover:text-vixual-red"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Start Project button in mobile menu */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="pt-4 border-t border-vixual-dark/10"
              >
                <Link href="#contact" onClick={closeMenu}>
                  <button className="w-full bg-vixual-red text-white px-7 py-3 rounded-full text-sm font-bold uppercase tracking-widest shadow-lg hover:bg-[#a01e1e] transition-colors">
                    Start Project
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
