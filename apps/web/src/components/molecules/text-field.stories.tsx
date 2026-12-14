import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextField } from "./text-field";

const meta = {
  component: TextField,
  args: { label: "O que você procura?", icon: "search" },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Search: Story = { args: { type: "search", className: "w-[215px]" } };
export const Location: Story = {
  args: {
    label: "Local de retirada",
    icon: "location_on",
    tone: "inverse",
    className: "max-w-[692px]",
  },
  decorators: [
    (Story) => (
      <div className="bg-brand-dark p-8">
        <Story />
      </div>
    ),
  ],
};
export const Filled: Story = {
  args: { defaultValue: "Hatch automático", className: "w-64" },
};
