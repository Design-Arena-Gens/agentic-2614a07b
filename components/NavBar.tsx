"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  return (
    <motion.nav
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{ backgroundColor: scrolled ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0)" }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-40 backdrop-blur-sm"
      onViewportEnter={() => setScrolled(false)}
      onViewportLeave={() => setScrolled(true)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-6">
        <Link href="/" className="text-2xl font-extrabold text-red-600">NETFLIXED</Link>
        <div className="hidden md:flex items-center gap-4 text-sm text-neutral-200">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/samples" className="hover:text-white">Samples</Link>
          <Link href="/search" className="hover:text-white">Search</Link>
        </div>
      </div>
    </motion.nav>
  );
}
