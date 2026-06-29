"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed top-0 w-full z-50 glass-panel border-b border-white/5 px-6 py-5 flex justify-between items-center"
    >
      <div className="text-2xl font-serif text-oyster tracking-[0.2em] uppercase">
        Phuket <span className="text-gold">Garden</span>
      </div>

      <div className="hidden md:flex gap-10 text-xs font-sans tracking-[0.15em] text-oyster/70 uppercase">
        <Link href="#menu" className="hover:text-gold transition-colors duration-300">Menu</Link>
        <Link href="#story" className="hover:text-gold transition-colors duration-300">Our Story</Link>
        <Link href="#location" className="hover:text-gold transition-colors duration-300">Location</Link>
      </div>

      <button className="hidden md:block border border-gold/50 text-gold px-6 py-2 text-xs font-sans tracking-[0.1em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-500">
        VIP Concierge
      </button>
    </motion.nav>
  );
}