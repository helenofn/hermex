import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { VehicleImage } from "./vehicle-image";

const meta = {
  component: VehicleImage,
  args: { src: "/vehicles/hb20.png", alt: "Hyundai HB20 preto" },
} satisfies Meta<typeof VehicleImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Para fotos que já têm espaço em volta do carro. */
export const WithoutPadding: Story = {
  args: {
    src: "/vehicles/renegade.png",
    alt: "Jeep Renegade preto",
    padded: false,
  },
};
