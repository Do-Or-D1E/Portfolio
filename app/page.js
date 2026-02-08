"use client";

import * as React from "react";

import { motion, useInView } from "framer-motion";
import { TypingText } from "@/components/animate-ui/text/typing";
import { LiquidButton } from "@/components/animate-ui/buttons/liquid";
import GradientText from "@/components/ui/gradient-text";
import { Spotlight } from "@/components/ui/spotlight-new";
import { HighlightText } from "@/components/animate-ui/text/highlight";
import { IconCloud } from "@/components/magicui/icon-cloud";
import { OrbitingCircles } from "@/components/magicui/orbiting-circles";
import { File, Settings, Search } from "lucide-react";
import Image from "next/image";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import Squares from "@/components/ui/squares";
import { ShinyButton } from "@/components/magicui/shiny-button";
import { TextShimmer } from "@/components/text-shimmer";
import TechStackCard from "@/components/tech-stack-card";
import { Timeline } from "@/components/ui/timeline";
export default function Home() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const slugs = [
    "typescript",
    "javascript",

    "react",

    "html5",
    "css3",
    "nodedotjs",
    "express",
    "nextdotjs",

    "amazonaws",
    "postgresql",

    "vercel",
    "testinglibrary",
    "shadcnui",
    "mui",
    "docker",
    "git",
    "github",
    "gitlab",
    "visualstudiocode",
  ];
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
  );
  
  const timelineData = [
    {
      title: "2024",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
            Built and launched Aceternity UI and Aceternity UI Pro from scratch
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="https://assets.aceternity.com/templates/startup-1.webp"
              alt="startup template"
              width={500}
              height={500}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <Image
              src="https://assets.aceternity.com/templates/startup-2.webp"
              alt="startup template"
              width={500}
              height={500}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
          </div>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
            Launched the first version of Aceternity UI with 20+ components
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="https://assets.aceternity.com/pro/hero-sections.png"
              alt="hero template"
              width={500}
              height={500}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
            <Image
              src="https://assets.aceternity.com/features-section.png"
              alt="feature template"
              width={500}
              height={500}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
          </div>
        </div>
      ),
    },
    {
      title: "2022",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
            Started working on various web development projects and building UI components
          </p>
        </div>
      ),
    },
  ];
  
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/AbdulMajeed_Resume.pdf";
    link.download = "AbdulMajeed_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="h-screen w-full flex items-center justify-center antialiased bg-grid-white/[0.02] relative overflow-hidden">
        <Spotlight className="bg-gradient-to-b from-neutral-50 to-neutral-400" />
        <div className="p-4 max-w-7xl mx-auto relative z-10 w-full">
          <motion.h1
            ref={ref}
            initial={{ filter: "blur(20px)", opacity: 0 }}
            animate={isInView ? { filter: "blur(0px)", opacity: 1 } : {}}
            transition={{ duration: 1.2 }}
            className="text-xl text-center sm:text-4xl font-bold tracking-tighter md:text-6xl md:leading-[4rem]"
          >
            <span className="dark:bg-gradient-to-b dark:from-neutral-50 dark:to-neutral-400 dark:bg-clip-text dark:text-transparent">
              Hello, I am
            </span>
            <HighlightText
              className="ml-5 text-xl text-center sm:text-4xl font-bold tracking-tighter md:text-6xl md:leading-[4rem]"
              text="Abdul Majeed"
              textClassName=""
              transition={{ duration: 1.68, ease: "easeInOut" }}
            />
          </motion.h1>

          <div className="flex flex-col items-center text-center mt-8 gap-5">
            <TypingText
              className="text-4xl font-semibold dark:bg-gradient-to-b dark:from-neutral-50 dark:to-neutral-400 dark:bg-clip-text dark:text-transparent pb-2"
              text={[
                "I am a full-stack engineer.",
                "I build responsive pixel-perfect sites.",
                "Let's create something amazing!",
              ]}
              cursor
              cursorClassName="h-9"
              duration={48}
              loop={true}
              holdDelay={2150}
            />
            
            <div className="flex flex-row gap-4 mt-6">
              <button 
                onClick={handleDownload}
                className="group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap border border-white/10 px-6 py-3 bg-black/80 backdrop-blur-xl rounded-2xl shadow-2xl transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
              >
                <div className="-z-30 blur-[2px] absolute inset-0 overflow-visible">
                  <div className="absolute inset-0 h-full aspect-square animate-shimmer-slide">
                    <div className="absolute -inset-full w-auto rotate-0 animate-spin-around bg-[conic-gradient(from_calc(270deg-45deg),transparent_0,rgba(255,255,255,0.3)_90deg,transparent_90deg)]" />
                  </div>
                </div>
                <TextShimmer duration={3} spread={15} className="uppercase font-semibold text-base tracking-wide relative z-10">
                  View my work
                </TextShimmer>
                <div className="absolute size-full rounded-2xl shadow-[inset_0_-8px_10px_#ffffff1f] group-hover:shadow-[inset_0_-6px_10px_#ffffff3f] group-active:shadow-[inset_0_-10px_10px_#ffffff3f] transition-all duration-300" />
                <div className="absolute -z-20 bg-black/80 backdrop-blur-xl rounded-2xl inset-[0.05em]" />
              </button>
              
              <ShimmerButton
                shimmerSpread="160deg"
                shimmerColor="#0000FF"
                shimmerSize="0.21rem"
                shimmerDuration="5s"
                className="shadow-2xl"
                background="rgba(0, 0, 0, 1)"
                onClick={handleDownload}
              >
                <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-lg">
                  Download CV
                </span>
              </ShimmerButton>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="relative w-full py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="flex justify-center mb-16">
            <div className="px-[19px] py-[6px] rounded-[45px] shadow-[0px_4px_4px_0px_rgba(255,255,255,0.1)] outline outline-1 outline-white/30 inline-flex justify-center items-center gap-3 overflow-hidden select-none">
              <div className="size-2.5 bg-[#0071e3] rounded-full"></div>
              <div className="text-white text-[16px] sm:text-[22px] font-medium">
                Tech Stack I&apos;ve Worked With
              </div>
            </div>
          </div>

          {/* Tech Stack Card and Icon Cloud Container */}
          <div className="relative flex flex-col lg:flex-row gap-8 items-center">
            {/* Tech Stack Card - Left Side (60% width) */}
            <div className="w-full lg:w-[60%]">
              <TechStackCard />
            </div>

            {/* Icon Cloud - Right Side (40% width) */}
            <div className="relative h-[500px] w-full lg:w-[40%] flex items-center justify-center">
              <IconCloud images={images} className="absolute scale-90" />
              
              <OrbitingCircles radius={140}>
                <Image
                  src="https://cdn.simpleicons.org/react/react.svg"
                  alt="react"
                  width={85}
                  height={85}
                />
                <Image
                  src="https://cdn.simpleicons.org/nextdotjs/nextdotjs.svg"
                  alt="nextjs"
                  width={85}
                  height={85}
                />
                <Image
                  src="https://cdn.simpleicons.org/javascript/javascript.svg"
                  alt="javascript"
                  width={85}
                  height={85}
                />
                <Image
                  src="https://cdn.simpleicons.org/html5/html5.svg"
                  alt="html5"
                  width={85}
                  height={85}
                />
              </OrbitingCircles>

              <OrbitingCircles radius={210} reverse speed={2}>
                <Image
                  src="https://cdn.simpleicons.org/react/react.svg"
                  alt="react"
                  width={85}
                  height={85}
                />
                <Image
                  src="https://cdn.simpleicons.org/nextdotjs/nextdotjs.svg"
                  alt="nextjs"
                  width={85}
                  height={85}
                />
                <Image
                  src="https://cdn.simpleicons.org/javascript/javascript.svg"
                  alt="javascript"
                  width={85}
                  height={85}
                />
                <Image
                  src="https://cdn.simpleicons.org/html5/html5.svg"
                  alt="html5"
                  width={85}
                  height={85}
                />
              </OrbitingCircles>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline Section */}
      <section className="relative w-full py-20">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="flex justify-center mb-16">
            <div className="px-[19px] py-[6px] rounded-[45px] shadow-[0px_4px_4px_0px_rgba(255,255,255,0.1)] outline outline-1 outline-white/30 inline-flex justify-center items-center gap-3 overflow-hidden select-none">
              <div className="size-2.5 bg-[#0071e3] rounded-full"></div>
              <div className="text-white text-[16px] sm:text-[22px] font-medium">
                My Experience
              </div>
            </div>
          </div>
        </div>
        
        {/* Timeline Component */}
        <Timeline data={timelineData} />
      </section>

      {/* Footer */}
      <footer className="relative w-full bg-transparent py-6 md:py-8 lg:py-10">
        <div className="max-w-[2560px] mx-auto px-6 sm:px-10 md:px-12 lg:px-16 xl:px-20">
          <div 
            className="relative mx-auto rounded-2xl overflow-hidden"
            style={{
              maxWidth: "min(100%, 2600px)",
              width: "100%",
              background: "rgba(255, 255, 255, 0.02)",
              backdropFilter: "blur(12px) saturate(180%)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "rgba(255, 255, 255, 0.05) 0px 1px 0px inset, rgba(0, 0, 0, 0.1) 0px 4px 16px"
            }}
          >
            {/* Gradient overlay */}
            <div 
              className="absolute inset-0 z-0"
              style={{
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)"
              }}
            ></div>

            {/* Content */}
            <div className="relative z-10 px-6 sm:px-8 md:px-10 py-6 sm:py-8 text-center">
              {/* LinkedIn Button */}
              <div className="flex justify-center mb-6 sm:mb-8">
                <a
                  href="https://www.linkedin.com/in/abdulmajeedibrar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2 text-center outline-none no-underline text-white w-[200px] h-8 rounded-2xl bg-[rgb(10,102,194)] transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg"
                  style={{ fontFamily: "'SF Pro Text', Helvetica, sans-serif" }}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  Follow on LinkedIn
                </a>
              </div>

              {/* Description */}
              <div className="mb-6 sm:mb-8">
                <p className="text-white/70 text-base sm:text-lg md:text-xl font-normal leading-relaxed">
                  I love working in{" "}
                  <span className="text-white font-semibold">
                    Full-Stack Dev, Artificial Intelligence & Automation
                  </span>
                </p>
              </div>

              {/* Name */}
              <div className="mb-4 sm:mb-6 px-4 overflow-visible">
                <h1 
                  className="font-semibold leading-[1.3] bg-clip-text text-transparent bg-gradient-to-b from-[#FFFFFF] via-[#9e9e9e] to-[#575757]"
                  style={{ 
                    fontSize: "clamp(32px, 6vw, 72px)",
                    WebkitTextFillColor: "transparent",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    paddingBottom: "0.15em"
                  }}
                >
                  Abdul Majeed
                </h1>
              </div>

              {/* Copyright */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-white/40 text-xs sm:text-sm font-normal">
                  All rights are reserved or permitted. ©
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
