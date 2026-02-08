"use client";

import { useState, useRef, useEffect } from "react";
import { House, Info, Briefcase, Mic, BookOpen } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: House },
  { href: "#about", label: "About", icon: Info },
  { href: "/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/engagements", label: "Engagements", icon: Mic },
  { href: "/blogs", label: "Blogs", icon: BookOpen },
];

export default function AnimatedNavbar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pillStyle, setPillStyle] = useState({});
  const navItemsRef = useRef([]);

  useEffect(() => {
    updatePillPosition(activeIndex);
  }, [activeIndex]);

  const updatePillPosition = (index) => {
    const element = navItemsRef.current[index];
    if (element) {
      setPillStyle({
        width: `${element.offsetWidth}px`,
        transform: `translateX(${element.offsetLeft}px)`,
      });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] flex justify-center pt-4 sm:pt-6 md:pt-10">
      <header className="relative">
        {/* Refraction layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-white/[0.01] rounded-full pointer-events-none z-[1]"></div>
        
        <nav className="relative flex items-center p-2 backdrop-blur-xl bg-black/30 border border-white/20 rounded-full shadow-lg z-[2] overflow-hidden transition-shadow duration-300 ease-in-out hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          {/* Static glare effect */}
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/[0.15] via-white/[0.05] to-transparent rounded-t-full pointer-events-none z-10"></div>
          
          {/* Pill indicator - glass inside glass */}
          <div 
            className="absolute h-[calc(100%-8px)] bg-white/20 backdrop-blur-md rounded-full shadow pointer-events-none z-0 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              ...pillStyle,
              opacity: 1,
            }}
          ></div>
          
          {/* Nav items */}
          <div className="relative flex gap-1 z-[1]">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  ref={(el) => (navItemsRef.current[index] = el)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 no-underline text-sm font-medium rounded-full transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] cursor-pointer whitespace-nowrap leading-tight hover:text-white/95 hover:scale-105 ${
                    activeIndex === index ? "text-white scale-105" : "text-white/60"
                  } sm:px-5 sm:py-2.5 lg:text-base lg:px-6 lg:py-3`}
                  href={item.href}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="flex items-center justify-center flex-shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110">
                    <Icon 
                      className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] lg:w-6 lg:h-6" 
                      aria-hidden="true"
                    />
                  </span>
                  <span className="hidden sm:inline">{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      </header>
    </div>
  );
}
