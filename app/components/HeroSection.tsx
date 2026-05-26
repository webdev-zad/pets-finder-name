"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

function HeroSectionBase() {
  return (
    <div className="relative w-full h-full flex justify-center items-center overflow-hidden">
      <div className="relative w-full max-w-2xl mx-auto flex justify-center">
        {/* Background text */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1
            className="text-[6rem] md:text-[10rem] lg:text-[12rem] font-black leading-[0.85] 
            text-center text-red-600 tracking-tighter uppercase"
            style={{ fontFamily: "var(--font-display)" }}
          >
            I NEED
            <br />
            <span className="whitespace-nowrap">A NAME</span>
          </h1>
        </motion.div>

        {/* Dog image */}
        <motion.div
          className="relative z-10 w-[250px] h-[300px] md:w-[350px] md:h-[420px] mt-28 md:mt-40"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        >
          <Image
            src="/Dog1.png"
            alt="Cute puppy looking for a name"
            fill
            unoptimized
            className="object-contain object-bottom"
            preload
          />
        </motion.div>
      </div>
    </div>
  );
}

export const HeroSection = memo(HeroSectionBase);
