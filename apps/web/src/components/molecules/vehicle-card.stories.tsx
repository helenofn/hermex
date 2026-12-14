import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { VehicleCard } from "./vehicle-card";

const meta = {
  component: VehicleCard,
  args: {
    name: "Hyundai HB20 1.0",
    description: "Hatch Manual",
    dailyRate: 120,
    image: { src: "/vehicles/hb20.png" },
    href: "#",
  },
} satisfies Meta<typeof VehicleCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Grid: Story = {
  render: (args) => (
    <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
      <VehicleCard {...args} />
      <VehicleCard
        name="Jeep Renegade 1.3"
        description="Suv Automático"
        dailyRate={140}
        image={{ src: "/vehicles/renegade.png", padded: false }}
        href="#"
      />
      <VehicleCard
        name="GM Spin 1.8"
        description="Minivan Automática 7 Lugares"
        dailyRate={320}
        image={{ src: "/vehicles/spin.png" }}
        href="#"
      />
    </div>
  ),
};
