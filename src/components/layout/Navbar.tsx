"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2">
            <span className="text-2xl">?</span> DarkWing
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
            <Link href="/explore" className="hover:text-text transition-colors">Explore</Link>
            <Link href="/wallpapers" className="hover:text-text transition-colors">Wallpapers</Link>
            <Link href="/videos" className="hover:text-text transition-colors">Videos</Link>
            <Link href="/stickers" className="hover:text-text transition-colors">Stickers</Link>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-muted hover:text-text transition-colors p-2">
            <Search className="w-5 h-5" />
          </button>
          <Link href="/freebies" className="text-sm font-medium text-text bg-surface px-4 py-2 rounded-full border border-white/10 hover:border-primary/50 transition-colors">
            Freebies
          </Link>
        </div>

        <button 
          className="md:hidden text-text p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-surface border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
          <Link href="/explore" className="text-text hover:text-primary transition-colors py-2" onClick={() => setIsOpen(false)}>Explore</Link>
          <Link href="/wallpapers" className="text-text hover:text-primary transition-colors py-2" onClick={() => setIsOpen(false)}>Wallpapers</Link>
          <Link href="/videos" className="text-text hover:text-primary transition-colors py-2" onClick={() => setIsOpen(false)}>Videos</Link>
          <Link href="/stickers" className="text-text hover:text-primary transition-colors py-2" onClick={() => setIsOpen(false)}>Stickers</Link>
          <Link href="/freebies" className="text-text hover:text-primary transition-colors py-2" onClick={() => setIsOpen(false)}>Freebies</Link>
        </div>
      )}
    </nav>
  );
}
