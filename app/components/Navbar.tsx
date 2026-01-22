'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-12">
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 -ml-2 text-zinc-600 hover:text-black"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <Link href="/solutions" className="hover:text-black transition-colors">Solutions <span className="inline-block"><ChevronDown className="w-3 h-3 inline pb-0.5"/></span></Link>
            <Link href="/products" className="hover:text-black transition-colors">Products <span className="inline-block"><ChevronDown className="w-3 h-3 inline pb-0.5"/></span></Link>
            <Link href="/about" className="hover:text-black transition-colors">About</Link>
          </div>
        </div>

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xs transform -skew-x-12">
              <span className="skew-x-12">C</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-black">CODERA</span>
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <button className="hidden sm:flex items-center gap-1 text-zinc-600 hover:text-black transition-colors">
            En <ChevronDown className="w-3 h-3" />
          </button>
          <Link 
            href="#contact" 
            className="bg-black text-white px-5 py-2.5 rounded-full hover:bg-zinc-800 transition-all font-medium whitespace-nowrap"
          >
            Get a Demo
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-zinc-100 shadow-xl px-6 py-6 flex flex-col gap-4">
          <Link 
            href="/solutions" 
            className="text-lg font-medium text-zinc-600 hover:text-black py-2 border-b border-zinc-50"
            onClick={() => setIsOpen(false)}
          >
            Solutions
          </Link>
          <Link 
            href="/products" 
            className="text-lg font-medium text-zinc-600 hover:text-black py-2 border-b border-zinc-50"
            onClick={() => setIsOpen(false)}
          >
            Products
          </Link>
          <Link 
            href="/about" 
            className="text-lg font-medium text-zinc-600 hover:text-black py-2 border-b border-zinc-50"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <button className="flex items-center justify-between text-lg font-medium text-zinc-600 hover:text-black py-2">
            English <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
