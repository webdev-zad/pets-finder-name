"use client";

import { useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { PetName, Category, FilterGroup, Gender } from "../types";
import { useFilteredNames } from "../hooks/useFilteredNames";
import { GenderSelector } from "./GenderSelector";
import { FilterBar } from "./FilterBar";
import { AlphabetBar } from "./AlphabetBar";
import { HeroSection } from "./HeroSection";
import { NameList } from "./NameList";
import { NameDetail } from "./NameDetail";

interface PetNameFinderProps {
  names: PetName[];
  categories: Category[];
  filterGroups: FilterGroup[];
  letters: string[];
}

export default function PetNameFinder({
  names,
  categories,
  filterGroups,
  letters,
}: PetNameFinderProps) {
  const [gender, setGender] = useState<Gender>("M");
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [activeCategoryIds, setActiveCategoryIds] = useState<Set<string>>(
    new Set()
  );
  const [selectedName, setSelectedName] = useState<PetName | null>(null);

  const stableActiveCategoryIds = useMemo(
    () => activeCategoryIds,
    [activeCategoryIds]
  );

  const filteredNames = useFilteredNames({
    names,
    gender,
    selectedLetter,
    activeCategoryIds: stableActiveCategoryIds,
  });

  const handleToggleCategory = useCallback((categoryId: string) => {
    setActiveCategoryIds((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);

  const handleSelectName = useCallback((name: PetName) => {
    setSelectedName((prev) => (prev?.id === name.id ? null : name));
  }, []);

  const handleSelectRelated = useCallback((name: PetName) => {
    setSelectedName(name);
    const firstLetter = name.title[0].toUpperCase();
    setSelectedLetter(firstLetter);
  }, []);

  // Determine which view to show
  const showHero = !selectedLetter && !selectedName;
  const showNameList = !!selectedLetter && !selectedName;
  const showDetail = !!selectedName;

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[var(--color-bg)]">
      {/* Gender selector — fixed height */}
      <div className="shrink-0">
        <GenderSelector selected={gender} onChange={setGender} />
      </div>

      {/* Filter bar — fixed height */}
      <div className="shrink-0">
        <FilterBar
          filterGroups={filterGroups}
          categories={categories}
          activeCategoryIds={stableActiveCategoryIds}
          onToggleCategory={handleToggleCategory}
        />
      </div>

      {/* Content area — fills remaining height */}
      <div className="flex-1 flex flex-col overflow-hidden max-w-7xl w-full mx-auto px-4 md:px-8 py-4">
        {/* Section title */}
        <h2
          className="text-xl md:text-2xl font-semibold text-stone-800 mb-3 shrink-0"
          style={{ fontFamily: "var(--font-display)" }}
        >
          All pets names
        </h2>

        {/* Alphabet bar — fixed height */}
        <div className="shrink-0">
          <AlphabetBar
            letters={letters}
            selectedLetter={selectedLetter}
            onSelect={setSelectedLetter}
          />
        </div>

        {/* Main content — fills remaining space */}
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {/* State 1: Cover page — hero "I NEED A NAME" */}
            {showHero && (
              <motion.div
                key="hero"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full flex items-center justify-center"
              >
                <HeroSection />
              </motion.div>
            )}

            {/* State 2: Name list browse — Dog2 + scrollable names */}
            {showNameList && (
              <motion.div
                key="browse"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full flex items-center justify-center"
              >
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 h-full">
                  {/* Dog image */}
                  <div className="hidden md:block relative w-[400px] lg:w-[500px] h-full max-h-[620px] shrink-0">
                    <Image
                      src="/Dog2.png"
                      alt="Happy dog"
                      fill
                      unoptimized
                      className="object-contain object-bottom"
                    />
                  </div>

                  {/* Name list */}
                  <NameList
                    names={filteredNames}
                    selectedName={selectedName}
                    onSelectName={handleSelectName}
                    fillHeight
                  />
                </div>
              </motion.div>
            )}

            {/* State 3: Detail view — name list + detail panel */}
            {showDetail && selectedName && (
              <motion.div
                key="detail"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col md:flex-row gap-8 md:gap-12 py-4 items-center overflow-hidden"
              >
                {/* Name list */}
                <NameList
                  names={filteredNames}
                  selectedName={selectedName}
                  onSelectName={handleSelectName}
                  fillHeight
                />

                {/* Name detail panel */}
                <div className="flex-1 overflow-y-auto">
                  <NameDetail
                    name={selectedName}
                    allNames={names}
                    categories={categories}
                    onSelectRelated={handleSelectRelated}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
