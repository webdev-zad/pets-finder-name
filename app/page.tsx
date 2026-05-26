import PetNameFinder from "./components/PetNameFinder";
import { ErrorBoundary } from "./components/ErrorBoundary";
import categoriesData from "../categories.json";
import namesData from "../names.json";
import lettersData from "../letters.json";
import type { CategoriesData, NamesData, LettersData } from "./types";

export default function Home() {
  const { data: categories, filterGroups } = categoriesData as CategoriesData;
  const { data: names } = namesData as NamesData;
  const { data: letters } = lettersData as LettersData;

  return (
    <main>
      <ErrorBoundary>
        <PetNameFinder
          names={names}
          categories={categories}
          filterGroups={filterGroups}
          letters={letters}
        />
      </ErrorBoundary>
    </main>
  );
}
