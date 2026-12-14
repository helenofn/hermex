import type { ReactNode } from "react";

const tones = {
  neutral: "border-border text-muted",
  /** Para fundos coloridos, como a barra de busca de carros. */
  inverse: "border-white text-white",
  secondary:
    "border-secondary text-secondary dark:border-foreground dark:text-foreground",
};

export type FieldTone = keyof typeof tones;

type FieldFrameProps = {
  /** Nome do campo para leitores de tela. */
  label: string;
  tone?: FieldTone;
  className?: string;
  children: ReactNode;
};

/** Moldura dos campos de formulário. O `children` deve conter um único controle. */
export function FieldFrame({
  label,
  tone = "neutral",
  className = "",
  children,
}: FieldFrameProps) {
  return (
    <label
      className={`relative flex h-control items-center gap-2 rounded-sm border px-[15px] text-base leading-[1.2] outline-offset-2 outline-current focus-within:outline-2 has-disabled:opacity-60 ${tones[tone]} ${className}`}
    >
      <span className="sr-only">{label}</span>
      {children}
    </label>
  );
}
