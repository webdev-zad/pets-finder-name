"use client";

import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Gender } from "../types";

interface GenderSelectorProps {
  selected: Gender;
  onChange: (gender: Gender) => void;
}

const genders: { value: Gender; label: string }[] = [
  { value: "M", label: "Male" },
  { value: "F", label: "Female" },
  { value: "both", label: "Both" },
];

function GenderSelectorBase({ selected, onChange }: GenderSelectorProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center gap-4 py-8 px-4"
      aria-label="Gender selection"
    >
      <h2 className="text-xl md:text-2xl font-medium text-stone-800 tracking-tight">
        Choose your pet&apos;s gender
      </h2>
      <div className="flex gap-2" role="radiogroup" aria-label="Pet gender">
        {genders.map(({ value, label }) => {
          const isActive = selected === value;
          return (
            <motion.button
              key={value}
              role="radio"
              aria-checked={isActive}
              onClick={() => onChange(value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={isActive ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 0.3 }}
              className={`
                relative px-6 py-2 rounded-md text-sm font-medium cursor-pointer
                border border-red-600 overflow-hidden
                ${
                  isActive
                    ? "bg-red-600 text-white shadow-md"
                    : "bg-white text-red-600 hover:bg-red-50"
                }
              `}
            >
              {/* Animated background fill on select */}
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    layoutId="gender-active-bg"
                    className="absolute inset-0 bg-red-600 rounded-md -z-0"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </AnimatePresence>
              <span className="relative z-10">{label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.section>
  );
}

export const GenderSelector = memo(GenderSelectorBase);
