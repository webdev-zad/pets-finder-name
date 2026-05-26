import type { Meta, StoryObj } from "@storybook/react";
import { FilterBar } from "../app/components/FilterBar";
import { useState } from "react";

const mockFilterGroups = [
  { id: "famous", label: "Famous", categoryIds: ["cat-famous-movies", "cat-famous-series"] },
  { id: "size", label: "Pet's size", categoryIds: ["cat-small", "cat-big"] },
  { id: "funny", label: "Funny", categoryIds: ["cat-cartoon", "cat-disney"] },
];

const mockCategories = [
  { id: "cat-famous-movies", name: "Movies", description: null },
  { id: "cat-famous-series", name: "Series", description: null },
  { id: "cat-small", name: "Small", description: null },
  { id: "cat-big", name: "Big", description: null },
  { id: "cat-cartoon", name: "Cartoon", description: null },
  { id: "cat-disney", name: "Disney", description: null },
];

const meta: Meta<typeof FilterBar> = {
  title: "Components/FilterBar",
  component: FilterBar,
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "warm", values: [{ name: "warm", value: "#f5f0eb" }] },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof FilterBar>;

function InteractiveFilterBar() {
  const [active, setActive] = useState<Set<string>>(new Set());
  return (
    <FilterBar
      filterGroups={mockFilterGroups}
      categories={mockCategories}
      activeCategoryIds={active}
      onToggleCategory={(id) => {
        setActive((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return next;
        });
      }}
    />
  );
}

export const Default: Story = {
  render: () => <InteractiveFilterBar />,
};

export const WithActiveFilters: Story = {
  args: {
    filterGroups: mockFilterGroups,
    categories: mockCategories,
    activeCategoryIds: new Set(["cat-cartoon", "cat-disney"]),
    onToggleCategory: () => {},
  },
};
