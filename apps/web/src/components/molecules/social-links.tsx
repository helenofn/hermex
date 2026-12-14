import Image from "next/image";
import { Heading } from "@/components/atoms/heading";

const networks = {
  whatsapp: { name: "WhatsApp", src: "/social/whatsapp.svg" },
  instagram: { name: "Instagram", src: "/social/instagram.svg" },
  tiktok: { name: "TikTok", src: "/social/tiktok.svg" },
};

type SocialLinksProps = {
  title?: string;
  links: { network: keyof typeof networks; href: string }[];
};

/** Para fundos escuros, como o rodapé. */
export function SocialLinks({
  title = "Siga nossas redes:",
  links,
}: SocialLinksProps) {
  return (
    <div className="flex flex-col items-start gap-4 text-white">
      <Heading>{title}</Heading>
      <ul className="flex gap-2">
        {links.map(({ network, href }) => (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-sm transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              <Image
                src={networks[network].src}
                alt={networks[network].name}
                width={32}
                height={32}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
