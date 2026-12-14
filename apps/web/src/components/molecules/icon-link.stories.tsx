import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IconLink } from "./icon-link";

const meta = {
  component: IconLink,
  args: { href: "/login", icon: "login", children: "Login" },
} satisfies Meta<typeof IconLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Login: Story = {};
export const SignUp: Story = {
  args: { icon: "account_circle", children: "Cadastro" },
};
