import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";

const meta = {
  component: Button,
  args: { children: "Ver detalhes" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = {
  args: { variant: "secondary", children: "Buscar" },
};
export const Outline: Story = {
  args: { variant: "outline", children: "Sair" },
};
export const Disabled: Story = { args: { disabled: true } };
