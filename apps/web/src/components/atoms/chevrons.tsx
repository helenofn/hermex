import Image from "next/image";

const sizes = {
  sm: { src: "/brand/chevrons-sm.svg", width: 77, height: 77 },
  lg: { src: "/brand/chevrons-lg.svg", width: 128, height: 127 },
};

type ChevronsProps = {
  size?: keyof typeof sizes;
  direction?: "left" | "right";
  className?: string;
};

/** Setas decorativas da marca, usadas no banner. */
export function Chevrons({
  size = "lg",
  direction = "right",
  className = "",
}: ChevronsProps) {
  return (
    <Image
      {...sizes[size]}
      alt=""
      className={`${direction === "left" ? "rotate-180" : ""} ${className}`}
    />
  );
}
