import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useFilteredNames, getRelatedNames } from "../hooks/useFilteredNames";
import type { PetName } from "../types";

const mockNames: PetName[] = [
  {
    id: "1",
    title: "Aaron",
    definition: "A Hebrew name meaning exalted.",
    gender: ["M"],
    categories: ["cat-short", "cat-unusual"],
  },
  {
    id: "2",
    title: "Abby",
    definition: "Means father's joy.",
    gender: ["F"],
    categories: ["cat-optimistic", "cat-short"],
  },
  {
    id: "3",
    title: "Acorn",
    definition: "Derived from German.",
    gender: ["M", "F"],
    categories: ["cat-nature", "cat-small"],
  },
  {
    id: "4",
    title: "Bella",
    definition: "Beautiful in Italian.",
    gender: ["F"],
    categories: ["cat-italian", "cat-short"],
  },
  {
    id: "5",
    title: "Bruno",
    definition: "German origin meaning brown.",
    gender: ["M"],
    categories: ["cat-german"],
  },
];

describe("useFilteredNames", () => {
  const defaultParams = {
    names: mockNames,
    gender: "both" as const,
    selectedLetter: null,
    activeCategoryIds: new Set<string>(),
  };

  it("returns all names sorted alphabetically when no filters are active", () => {
    const { result } = renderHook(() => useFilteredNames(defaultParams));
    expect(result.current.map((n) => n.title)).toEqual([
      "Aaron",
      "Abby",
      "Acorn",
      "Bella",
      "Bruno",
    ]);
  });

  it("filters by male gender", () => {
    const { result } = renderHook(() =>
      useFilteredNames({ ...defaultParams, gender: "M" })
    );
    const titles = result.current.map((n) => n.title);
    expect(titles).toContain("Aaron");
    expect(titles).toContain("Acorn"); // Acorn is both M and F
    expect(titles).toContain("Bruno");
    expect(titles).not.toContain("Bella"); // Bella is F only
  });

  it("filters by female gender", () => {
    const { result } = renderHook(() =>
      useFilteredNames({ ...defaultParams, gender: "F" })
    );
    const titles = result.current.map((n) => n.title);
    expect(titles).toContain("Abby");
    expect(titles).toContain("Acorn"); // both
    expect(titles).toContain("Bella");
    expect(titles).not.toContain("Aaron"); // M only
    expect(titles).not.toContain("Bruno"); // M only
  });

  it("filters by letter", () => {
    const { result } = renderHook(() =>
      useFilteredNames({ ...defaultParams, selectedLetter: "A" })
    );
    const titles = result.current.map((n) => n.title);
    expect(titles).toEqual(["Aaron", "Abby", "Acorn"]);
  });

  it("filters by category", () => {
    const { result } = renderHook(() =>
      useFilteredNames({
        ...defaultParams,
        activeCategoryIds: new Set(["cat-short"]),
      })
    );
    const titles = result.current.map((n) => n.title);
    expect(titles).toEqual(["Aaron", "Abby", "Bella"]);
  });

  it("combines gender + letter + category filters", () => {
    const { result } = renderHook(() =>
      useFilteredNames({
        ...defaultParams,
        gender: "F",
        selectedLetter: "A",
        activeCategoryIds: new Set(["cat-short"]),
      })
    );
    const titles = result.current.map((n) => n.title);
    // Abby is F, starts with A, has cat-short
    expect(titles).toEqual(["Abby"]);
  });

  it("returns empty array when no names match", () => {
    const { result } = renderHook(() =>
      useFilteredNames({ ...defaultParams, selectedLetter: "Z" })
    );
    expect(result.current).toEqual([]);
  });
});

describe("getRelatedNames", () => {
  it("returns names that share categories", () => {
    const currentName = mockNames[0]; // Aaron: cat-short, cat-unusual
    const related = getRelatedNames(currentName, mockNames, 3);
    const titles = related.map((n) => n.title);
    // Abby and Bella share cat-short
    expect(titles).toContain("Abby");
    expect(titles).toContain("Bella");
    expect(titles).not.toContain("Aaron"); // should exclude itself
  });

  it("returns at most `limit` names", () => {
    const currentName = mockNames[0]; // Aaron: cat-short, cat-unusual
    const related = getRelatedNames(currentName, mockNames, 1);
    expect(related.length).toBe(1);
  });

  it("returns empty array when name has no categories", () => {
    const nameWithNoCategories: PetName = {
      id: "99",
      title: "Test",
      definition: "",
      gender: ["M"],
      categories: [],
    };
    const related = getRelatedNames(nameWithNoCategories, mockNames);
    expect(related).toEqual([]);
  });
});
