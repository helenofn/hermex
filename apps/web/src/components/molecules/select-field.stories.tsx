import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SelectField } from "./select-field";

const toOptions = (labels: string[]) =>
  labels.map((label) => ({ value: label, label }));

const meta = {
  component: SelectField,
  args: {
    label: "Selecione a categoria",
    options: toOptions(["Hatch", "Sedan", "SUV", "Minivan"]),
  },
} satisfies Meta<typeof SelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Category: Story = {
  args: { tone: "secondary", className: "w-fit" },
};
export const Time: Story = {
  args: {
    label: "Horário de retirada",
    placeholder: "Horário",
    options: toOptions(["08:00", "09:00", "10:00"]),
    tone: "inverse",
    className: "w-32",
  },
  decorators: [
    (Story) => (
      <div className="bg-brand-dark p-8">
        <Story />
      </div>
    ),
  ],
};
