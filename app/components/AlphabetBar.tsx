"use client";

import { memo } from "react";
import { motion } from "framer-motion";

interface AlphabetBarProps {
  letters: string[];
  selectedLetter: string | null;
  onSelect: (letter: string | null) => void;
}

function AlphabetBarBase({ letters, selectedLetter, onSelect }: AlphabetBarProps) {
  // Add Ñ after N to match the Figma design
  const allLetters = [...letters];
  const nIndex = allLetters.indexOf("N");
  if (nIndex !== -1 && !allLetters.includes("Ñ")) {
    allLetters.splice(nIndex + 1, 0, "Ñ");
  }

  return (
    <nav aria-label="Filter by letter" className="px-4 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex flex-nowrap justify-center gap-0.5 md:gap-1.5 py-3 px-4 md:px-6 
        bg-white/60 backdrop-blur-sm rounded-full shadow-sm border border-stone-200/50
        overflow-x-auto scrollbar-hide"
      >
        {allLetters.map((letter, index) => {
          const isActive = selectedLetter === letter;
          return (
            <motion.button
              key={letter}
              onClick={() => onSelect(isActive ? null : letter)}
              aria-label={`Filter names starting with ${letter}`}
              aria-pressed={isActive}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: index * 0.015 }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`
                w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full
                text-sm md:text-base font-medium cursor-pointer relative
                ${
                  isActive
                    ? "text-white"
                    : "text-stone-600 hover:text-red-600"
                }
              `}
            >
              {/* Animated red circle background */}
              {isActive && (
                <motion.span
                  layoutId="letter-active"
                  className="absolute inset-0 bg-red-600 rounded-full shadow-md"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">{letter}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </nav>
  );
}

export const AlphabetBar = memo(AlphabetBarBase);
