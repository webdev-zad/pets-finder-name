import type { Meta, StoryObj } from "@storybook/react";
import { AlphabetBar } from "../app/components/AlphabetBar";
import { useState } from "react";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const meta: Meta<typeof AlphabetBar> = {
  title: "Components/AlphabetBar",
  component: AlphabetBar,
  parameters: {
    layout: "padded",
    backgrounds: { default: "warm", values: [{ name: "warm", value: "#f5f0eb" }] },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof AlphabetBar>;

function InteractiveAlphabetBar() {
  const [selected, setSelected] = useState<string | null>("A");
  return (
    <AlphabetBar letters={letters} selectedLetter={selected} onSelect={setSelected} />
  );
}

export const Default: Story = {
  render: () => <InteractiveAlphabetBar />,
};

export const NoSelection: Story = {
  args: {
    letters,
    selectedLetter: null,
    onSelect: () => {},
  },
};

export const LetterM: Story = {
  args: {
    letters,
    selectedLetter: "M",
    onSelect: () => {},
  },
};
