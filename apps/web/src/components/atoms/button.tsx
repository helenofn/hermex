import type { ComponentProps } from "react";

const variants = {
  primary: "bg-brand text-brand-foreground hover:bg-brand-dark",
  secondary: "bg-secondary text-white hover:bg-secondary-dark",
  outline: "border border-border bg-surface hover:border-muted",
};

/** Classes do botão, para aplicar também em links. */
export function buttonClass(variant: keyof typeof variants = "primary") {
  return `inline-flex h-control cursor-pointer items-center justify-center gap-2 rounded-sm px-4 text-base leading-[1.2] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]}`;
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
};

export function Button({
  variant,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${buttonClass(variant)} ${className}`}
      {...props}
    />
  );
}
