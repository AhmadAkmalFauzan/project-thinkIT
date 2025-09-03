"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

type MenuItem = { name: string; href: string };

const navigation: MenuItem[] = [
  { name: "Layanan", href: "#services" },
  { name: "Tentang", href: "#about" },
  { name: "Kontak", href: "#contact" },
];

const MenuIcon = () => (
  <svg
    className="h-7 w-7"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    className="h-7 w-7"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

function MobileMenu({ open, onClose }: MobileMenuProps){
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // kunci scroll saat menu terbuka
  useEffect(() => {
    if (!mounted) return;
    const original = document.documentElement.style.overflow;
    if (open) document.documentElement.style.overflow = "hidden";
    else document.documentElement.style.overflow = original || "";
    return () => {
      document.documentElement.style.overflow = original || "";
    };
  }, [open, mounted]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu-overlay"
          className="fixed inset-0 z-[9999] flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Overlay hitam */}
          <motion.div
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer kanan */}
          <motion.div
            key="drawer"
            className="relative ml-auto flex h-full w-72 flex-col bg-white shadow-xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            {/* Header drawer */}
            <div className="flex items-center justify-between border-b px-6 py-4">
              <span className="text-lg font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                thinkIT
              </span>
              <button onClick={onClose} className="p-2 text-gray-700">
                <CloseIcon />
              </button>
            </div>

            {/* Isi menu */}
            <nav className="flex flex-col px-6 py-6 gap-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-base font-semibold text-gray-800 hover:bg-gray-100"
                  onClick={onClose}
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#contact"
                className="mt-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-center font-semibold text-white shadow hover:bg-blue-500"
                onClick={onClose}
              >
                Hubungi Kami
              </a>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function Header(){
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[60] bg-white/70 backdrop-blur-lg shadow-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
        >
          thinkIT
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex lg:gap-x-10">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-block rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow hover:shadow-blue-300/50 transition"
        >
          Hubungi Kami
        </a>

        {/* Mobile burger */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 text-gray-700"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {/* Mobile menu portal */}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
