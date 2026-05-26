"use client";

import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import parse from "html-react-parser";
import type { PetName, Category } from "../types";
import { getRelatedNames } from "../hooks/useFilteredNames";

interface NameDetailProps {
  name: PetName;
  allNames: PetName[];
  categories: Category[];
  onSelectRelated: (name: PetName) => void;
}

function NameDetailBase({
  name,
  allNames,
  categories,
  onSelectRelated,
}: NameDetailProps) {
  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const categoryNames = name.categories
    .map((id) => categoryMap.get(id)?.name)
    .filter(Boolean);

  const relatedNames = useMemo(
    () => getRelatedNames(name, allNames, 3),
    [name, allNames]
  );

  const genderIcon = name.gender.includes("M") ? "♂" : "♀";
  const genderLabel = name.gender.length > 1 ? "Both" : name.gender[0] === "M" ? "Male" : "Female";

  // Clean HTML — replace \r\n, ensure no dangerous tags
  const cleanDefinition = name.definition
    .replace(/\\r\\n/g, "")
    .replace(/&nbsp;/g, " ");

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="flex-1 max-w-xl"
    >
      {/* Gender icon + Category */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl text-stone-500" aria-label={genderLabel}>
          {genderIcon}
        </span>
        <span className="text-lg font-medium text-stone-700">
          {categoryNames.join(" - ")}
        </span>
      </div>

      {/* Divider */}
      <hr className="border-stone-200 mb-6" />

      {/* Description */}
      <div className="text-stone-600 text-base md:text-lg leading-relaxed mb-8 prose prose-stone max-w-none">
        {parse(cleanDefinition)}
      </div>

      {/* Divider */}
      <hr className="border-stone-200 mb-6" />

      {/* Related names */}
      {relatedNames.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-stone-700 mb-2">
            Related name
          </h4>
          <div className="flex items-center gap-1 text-stone-400 text-sm">
            {relatedNames.map((related, idx) => (
              <span key={related.id}>
                <button
                  onClick={() => onSelectRelated(related)}
                  className="hover:text-red-600 transition-colors cursor-pointer"
                >
                  {related.title}
                </button>
                {idx < relatedNames.length - 1 && (
                  <span className="mx-1">-</span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Share buttons */}
      <div className="flex justify-end gap-3">
        <button
          aria-label="Copy link"
          className="w-8 h-8 flex items-center justify-center rounded-full 
            text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-all cursor-pointer"
          onClick={() => {
            navigator.clipboard?.writeText(window.location.href);
          }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </button>
        <button
          aria-label="Share on Twitter"
          className="w-8 h-8 flex items-center justify-center rounded-full 
            text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-all cursor-pointer"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
          </svg>
        </button>
        <button
          aria-label="Share on Messenger"
          className="w-8 h-8 flex items-center justify-center rounded-full 
            text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-all cursor-pointer"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.301 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111C24 4.974 18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8.2l3.131 3.26L19.752 8.2l-6.561 6.763z" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}

export const NameDetail = memo(NameDetailBase);
