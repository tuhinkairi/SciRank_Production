"use client";
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import menuData from './menuData';
import ButtonsRounded from '../Others/ButtonsRounded';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm z-[100] border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="relative w-[120px] md:w-[150px] lg:w-[180px]">
          <Image 
            src="/Images/Company/icon.png" 
            alt="Logo" 
            width={254} 
            height={120} 
            className="w-full h-auto object-contain"
            priority
          />
        </Link>
        
        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center justify-center gap-10 xl:gap-14">
          {menuData.map((item) => (
            <Link 
              className="text-base xl:text-lg hover:text-secondary font-medium capitalize transition-all duration-300" 
              key={item.id} 
              href={item.path} 
              target={item.newTab ? "_blank" : "_self"}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* DESKTOP BTNS */}
        <div className="hidden lg:flex items-center gap-4">
          <ButtonsRounded invert={true} onClick={() => router.push("/signup")} className="px-6 py-2.5">
            Sign Up
          </ButtonsRounded>
          <ButtonsRounded onClick={() => router.push("/signin")} className="px-6 py-2.5">
            Login
          </ButtonsRounded>
        </div>

        {/* MOBILE HAMBURGER */}
        <button 
          className="lg:hidden p-2 text-[#0F172A]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

      </div>

      {/* MOBILE MENU OVERLAY */}
      <div className={`lg:hidden fixed inset-0 top-[72px] bg-white z-[90] transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col p-6 gap-6 h-full overflow-y-auto">
          {menuData.map((item) => (
            <Link 
              className="text-2xl font-syne font-semibold border-b border-gray-100 pb-4" 
              key={item.id} 
              href={item.path}
              onClick={() => setIsOpen(false)}
            >
              {item.title}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-4">
            <ButtonsRounded invert={true} onClick={() => { setIsOpen(false); router.push("/signup"); }} className="w-full py-4 text-xl">
              Sign Up
            </ButtonsRounded>
            <ButtonsRounded onClick={() => { setIsOpen(false); router.push("/signin"); }} className="w-full py-4 text-xl">
              Login
            </ButtonsRounded>
          </div>
        </div>
      </div>
    </header>
  );
}