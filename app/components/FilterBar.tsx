"use client";

import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { FilterGroup, Category } from "../types";

interface FilterBarProps {
  filterGroups: FilterGroup[];
  categories: Category[];
  activeCategoryIds: Set<string>;
  onToggleCategory: (categoryId: string) => void;
}

function FilterBarBase({
  filterGroups,
  categories,
  activeCategoryIds,
  onToggleCategory,
}: FilterBarProps) {
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);

  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  return (
    <div className="bg-white/80 backdrop-blur-sm">
      {/* Filter group buttons */}
      <div className="border-y border-stone-200">
        <div className="flex items-center justify-center gap-0 px-4 md:px-8 overflow-x-auto">
          <span className="text-sm font-semibold text-stone-600 pr-4 shrink-0">
            Filters:
          </span>
          <div className="flex items-center">
            {filterGroups.map((group) => {
              const isOpen = openGroupId === group.id;
              const hasActiveFilters = group.categoryIds.some((id) =>
                activeCategoryIds.has(id)
              );

              return (
                <button
                  key={group.id}
                  onClick={() =>
                    setOpenGroupId(isOpen ? null : group.id)
                  }
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`
                    flex items-center gap-2 px-4 md:px-5 py-4 text-sm transition-all duration-200
                    border-x border-transparent cursor-pointer whitespace-nowrap
                    ${isOpen ? "border-stone-200 text-stone-900 font-semibold" : "hover:bg-stone-50"}
                    ${hasActiveFilters ? "text-red-600 font-semibold" : isOpen ? "" : "text-stone-600"}
                  `}
                >
                  {group.label}
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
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
              );
            })}
          </div>
        </div>
      </div>

      {/* Expanded category checkboxes — inline below */}
      <AnimatePresence>
        {openGroupId && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-stone-200"
          >
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 px-8 md:px-16 py-3">
              {filterGroups
                .find((g) => g.id === openGroupId)
                ?.categoryIds.map((catId) => {
                  const cat = categoryMap.get(catId);
                  if (!cat) return null;
                  const isChecked = activeCategoryIds.has(catId);

                  return (
                    <label
                      key={catId}
                      className="flex items-center gap-2 cursor-pointer 
                        text-sm text-stone-600 hover:text-stone-900 whitespace-nowrap"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleCategory(catId)}
                        className="w-4 h-4 rounded border-stone-300 text-red-600 
                          focus:ring-red-500 accent-red-600 cursor-pointer"
                      />
                      {cat.name}
                    </label>
                  );
                })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const FilterBar = memo(FilterBarBase);
