import { useMemo } from "react";
import type { PetName, Gender } from "../types";

interface UseFilteredNamesParams {
  names: PetName[];
  gender: Gender;
  selectedLetter: string | null;
  activeCategoryIds: Set<string>;
}

export function useFilteredNames({
  names,
  gender,
  selectedLetter,
  activeCategoryIds,
}: UseFilteredNamesParams): PetName[] {
  return useMemo(() => {
    let filtered = names;

    // 1. Filter by gender
    if (gender !== "both") {
      filtered = filtered.filter((name) => name.gender.includes(gender));
    }

    // 2. Filter by active category IDs
    if (activeCategoryIds.size > 0) {
      filtered = filtered.filter((name) =>
        name.categories.some((catId) => activeCategoryIds.has(catId))
      );
    }

    // 3. Filter by selected letter
    if (selectedLetter) {
      if (selectedLetter === "Ñ") {
        filtered = filtered.filter((name) =>
          name.title.toUpperCase().startsWith("Ñ")
        );
      } else {
        filtered = filtered.filter(
          (name) =>
            name.title.toUpperCase().startsWith(selectedLetter.toUpperCase())
        );
      }
    }

    // 4. Sort alphabetically
    filtered = [...filtered].sort((a, b) =>
      a.title.localeCompare(b.title)
    );

    return filtered;
  }, [names, gender, selectedLetter, activeCategoryIds]);
}

/**
 * Get related names by finding names that share at least one category.
 * Returns up to `limit` names, excluding the current one.
 */
export function getRelatedNames(
  currentName: PetName,
  allNames: PetName[],
  limit = 3
): PetName[] {
  if (currentName.categories.length === 0) return [];

  const currentCategorySet = new Set(currentName.categories);

  return allNames
    .filter(
      (name) =>
        name.id !== currentName.id &&
        name.categories.some((catId) => currentCategorySet.has(catId))
    )
    .slice(0, limit);
}
