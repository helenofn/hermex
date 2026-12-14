import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Heading } from "./heading";

const meta = {
  component: Heading,
  args: { children: "Siga nossas redes:" },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ExtraSmall: Story = {};
export const Banner: Story = {
  args: {
    as: "h1",
    size: "xxl",
    className: "max-w-[672px] text-white",
    children: (
      <>
        <span className="text-brand">Encontre o carro ideal</span> para todas as
        ocasiões
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="bg-secondary-dark p-8">
        <Story />
      </div>
    ),
  ],
};
