 'use client'; // Required in Next.js App Router for useState

import Image from "next/image";
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 bg-white">
      {/* 1. Main Header Container */}
      <div className="max-w-6xl mx-auto flex justify-between items-center p-6">
        
        {/* Logo */}
        <div className="relative w-[139px] h-[20px]">
          <Image 
            src="/logo-dark.svg" 
            alt="Easybank Logo" 
            fill
            priority 
          />
        </div>

        {/* 2. Desktop Links (Hidden on Mobile) */}
        <ul className="hidden md:flex gap-6 text-gray-400">
          <li className="hover:text-dark-blue cursor-pointer transition-colors">Home</li>
          <li className="hover:text-dark-blue cursor-pointer transition-colors">About</li>
          <li className="hover:text-dark-blue cursor-pointer transition-colors">Contact</li>
          <li className="hover:text-dark-blue cursor-pointer transition-colors">Blog</li>
          <li className="hover:text-dark-blue cursor-pointer transition-colors">Careers</li>
        </ul>

        {/* 3. Desktop Button */}
        <button className="hidden md:block bg-gradient-to-r from-green-400 to-cyan-400 text-white px-7 py-3 rounded-full font-bold hover:opacity-80 transition-opacity">
          Request Invite
        </button>

        {/* 4. Mobile Toggle Icon */}
        <button 
          className="md:hidden focus:outline-none" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Image 
            src={isMenuOpen ? "/icon-close.svg" : "/icon-hamburger.svg"} 
            alt="Menu Toggle" 
            width={24} 
            height={24} 
          />
        </button>
      </div>

      {/* --- MOBILE OVERLAY & MENU --- */}

      {/* Darkened Background Scrim */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-gradient-to-b from-black/60 to-transparent z-40 md:hidden top-[72px]" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Modal */}
      {isMenuOpen && (
        <div className="absolute top-24 left-6 right-6 bg-white rounded-md p-8 shadow-2xl z-50 md:hidden text-center">
          <ul className="flex flex-col gap-6 text-dark-blue font-medium">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;






