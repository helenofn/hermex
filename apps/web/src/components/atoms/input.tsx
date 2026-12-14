import type { ComponentProps } from "react";

/** Sem moldura: use dentro de um `FieldFrame`, que dá a borda, a cor e o foco. */
export function Input({ className = "", ...props }: ComponentProps<"input">) {
  return (
    <input
      className={`h-full w-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-current placeholder:opacity-100 placeholder-shown:[&::-webkit-search-cancel-button]:hidden disabled:cursor-not-allowed ${className}`}
      {...props}
    />
  );
}
