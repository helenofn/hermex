import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon, iconNames } from "./icon";

const meta = {
  component: Icon,
  args: { name: "search", size: 24 },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const All: Story = {
  render: ({ size }) => (
    <ul className="flex flex-wrap gap-6">
      {iconNames.map((name) => (
        <li key={name} className="flex flex-col items-center gap-2 text-sm">
          <Icon name={name} size={size} />
          {name}
        </li>
      ))}
    </ul>
  ),
};
