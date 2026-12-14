import type { ComponentProps } from "react";

const variants = {
  primary: "bg-brand text-brand-foreground hover:opacity-90",
  outline: "border border-border bg-surface hover:border-muted",
};

/** Classes do botão, para aplicar também em links. */
export function buttonClass(variant: keyof typeof variants = "primary") {
  return `inline-flex h-11 cursor-pointer items-center justify-center gap-3 rounded-lg px-5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]}`;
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
