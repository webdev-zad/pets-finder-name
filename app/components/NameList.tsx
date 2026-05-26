"use client";

import { memo, useRef, useCallback, useState, useEffect } from "react";
import { motion } from "framer-motion";
// react-window available for larger datasets — currently using native scroll
// for optimal compatibility with Next.js SSR
// import { List } from "react-window";
import type { PetName } from "../types";

interface NameListProps {
  names: PetName[];
  selectedName: PetName | null;
  onSelectName: (name: PetName) => void;
  fillHeight?: boolean;
}

function NameListBase({
  names,
  selectedName,
  onSelectName,
  fillHeight,
}: NameListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [centerIndex, setCenterIndex] = useState(0);

  // Calculate which item is in the center of the visible scroll area
  const updateCenterItem = useCallback(() => {
    const container = listRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.top + containerRect.height / 2;

    const items = container.querySelectorAll("[data-name-index]");
    let closestIndex = 0;
    let closestDistance = Infinity;

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.top + rect.height / 2;
      const distance = Math.abs(containerCenter - itemCenter);
      const index = parseInt(item.getAttribute("data-name-index") || "0");

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCenterIndex(closestIndex);
  }, []);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    updateCenterItem();
    container.addEventListener("scroll", updateCenterItem, { passive: true });
    return () => container.removeEventListener("scroll", updateCenterItem);
  }, [updateCenterItem, names]);

  const scrollUp = useCallback(() => {
    listRef.current?.scrollBy({ top: -270, behavior: "smooth" });
  }, []);

  const scrollDown = useCallback(() => {
    listRef.current?.scrollBy({ top: 270, behavior: "smooth" });
  }, []);

  if (names.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 text-stone-400">
        <p className="text-lg">No names found matching your filters.</p>
      </div>
    );
  }

  return (
    <div
      className={`flex items-start gap-4 w-full max-w-[350px] md:max-w-[500px] ${
        fillHeight ? "h-full" : ""
      }`}
    >
      {/* Scrollable name list */}
      <div
        ref={listRef}
        className={`overflow-y-auto flex-1 scrollbar-hide ${
          fillHeight ? "h-full" : "h-[500px]"
        }`}
        role="listbox"
        aria-label="Pet names"
      >
        {names.map((name, index) => {
          const isCenter = index === centerIndex && !selectedName;
          const isSelected = selectedName?.id === name.id;
          const isHighlighted = isCenter || isSelected;

          return (
            <motion.button
              key={name.id}
              data-name-index={index}
              onClick={() => onSelectName(name)}
              role="option"
              aria-selected={isSelected}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.2,
                delay: Math.min(index * 0.02, 0.4),
              }}
              whileTap={{ scale: 0.97 }}
              className={`
                block w-full text-left py-2 md:py-3 px-2 transition-all duration-300 cursor-pointer
                tracking-tight
                ${
                  isHighlighted
                    ? "text-red-600 origin-left"
                    : "text-stone-300 hover:text-stone-400"
                }
              `}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: isHighlighted ? "80px" : "60px",
                fontWeight: isHighlighted ? 400 : 300,
                lineHeight: 1.1,
              }}
            >
              {name.title}
            </motion.button>
          );
        })}
      </div>

      {/* Arrows on the right */}
      <div
        className={`flex flex-col items-center justify-between py-2 ${
          fillHeight ? "h-full" : "h-[500px]"
        }`}
      >
        <button
          onClick={scrollUp}
          aria-label="Scroll names up"
          className="text-red-500 hover:text-red-600 transition-colors cursor-pointer p-1"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>

        <button
          onClick={scrollDown}
          aria-label="Scroll names down"
          className="text-red-500 hover:text-red-600 transition-colors cursor-pointer p-1"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export const NameList = memo(NameListBase);
