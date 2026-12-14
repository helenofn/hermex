import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DateField } from "./date-field";

const meta = {
  component: DateField,
  args: { label: "Data de retirada", tone: "inverse", className: "w-40" },
  decorators: [
    (Story) => (
      <div className="bg-brand-dark p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "2026-12-20" } };
