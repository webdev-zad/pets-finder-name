export interface PetName {
  id: string;
  title: string;
  definition: string;
  gender: ("M" | "F")[];
  categories: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
}

export interface FilterGroup {
  id: string;
  label: string;
  categoryIds: string[];
}

export interface CategoriesData {
  data: Category[];
  filterGroups: FilterGroup[];
}

export interface NamesData {
  data: PetName[];
}

export interface LettersData {
  data: string[];
}

export type Gender = "M" | "F" | "both";
