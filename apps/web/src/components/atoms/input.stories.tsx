import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FieldFrame } from "./field-frame";
import { Input } from "./input";

const meta = {
  component: Input,
  args: { placeholder: "O que você procura?" },
  decorators: [
    (Story) => (
      <FieldFrame label="Busca" className="w-64">
        <Story />
      </FieldFrame>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "Hyundai HB20" } };
