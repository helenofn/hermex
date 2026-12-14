import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Price } from "./price";

const meta = {
  component: Price,
  args: { amount: 120 },
} satisfies Meta<typeof Price>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithCents: Story = { args: { amount: 1120.5 } };
