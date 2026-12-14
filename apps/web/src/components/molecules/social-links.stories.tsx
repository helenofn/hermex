import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLinks } from "./social-links";

const meta = {
  component: SocialLinks,
  args: {
    links: [
      { network: "whatsapp", href: "https://www.whatsapp.com" },
      { network: "instagram", href: "https://www.instagram.com" },
      { network: "tiktok", href: "https://www.tiktok.com" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="bg-secondary-dark p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
