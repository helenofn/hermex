import type { ComponentProps } from "react";

const sizes = { xs: "text-heading-xs", xxl: "text-heading-xxl" };

type HeadingProps = ComponentProps<"h2"> & {
  /** Nível semântico, independente do tamanho visual. */
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizes;
};

export function Heading({
  as: Tag = "h2",
  size = "xs",
  className = "",
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={`font-heading font-bold ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
