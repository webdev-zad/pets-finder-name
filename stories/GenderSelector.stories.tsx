import type { Meta, StoryObj } from "@storybook/react";
import { GenderSelector } from "../app/components/GenderSelector";
import { useState } from "react";

const meta: Meta<typeof GenderSelector> = {
  title: "Components/GenderSelector",
  component: GenderSelector,
  parameters: {
    layout: "centered",
    backgrounds: { default: "warm", values: [{ name: "warm", value: "#f5f0eb" }] },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof GenderSelector>;

// Interactive wrapper
function InteractiveGenderSelector() {
  const [selected, setSelected] = useState<"M" | "F" | "both">("M");
  return <GenderSelector selected={selected} onChange={setSelected} />;
}

export const Default: Story = {
  render: () => <InteractiveGenderSelector />,
};

export const MaleSelected: Story = {
  args: {
    selected: "M",
    onChange: () => {},
  },
};

export const FemaleSelected: Story = {
  args: {
    selected: "F",
    onChange: () => {},
  },
};

export const BothSelected: Story = {
  args: {
    selected: "both",
    onChange: () => {},
  },
};
