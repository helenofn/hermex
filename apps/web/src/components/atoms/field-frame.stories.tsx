import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FieldFrame } from "./field-frame";
import { Input } from "./input";

const meta = {
  component: FieldFrame,
  args: {
    label: "Campo",
    className: "w-64",
    children: <Input placeholder="Campo" />,
  },
} satisfies Meta<typeof FieldFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Secondary: Story = { args: { tone: "secondary" } };
export const Inverse: Story = {
  args: { tone: "inverse" },
  decorators: [
    (Story) => (
      <div className="bg-brand-dark p-8">
        <Story />
      </div>
    ),
  ],
};
export const Disabled: Story = {
  args: { children: <Input placeholder="Campo" disabled /> },
};
