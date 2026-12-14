import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Chevrons } from "./chevrons";

const meta = { component: Chevrons } satisfies Meta<typeof Chevrons>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};
export const SmallLeft: Story = { args: { size: "sm", direction: "left" } };
