import type { ComponentProps } from "react";
import { FieldFrame, type FieldTone } from "@/components/atoms/field-frame";
import { Icon } from "@/components/atoms/icon";

type SelectFieldProps = Omit<ComponentProps<"select">, "children"> & {
  label: string;
  options: { value: string; label: string }[];
  /** Texto da opção vazia. */
  placeholder?: string;
  tone?: FieldTone;
};

/** Lista nativa com a aparência do Figma. O `className` vai para a moldura. */
export function SelectField({
  label,
  options,
  placeholder = label,
  tone,
  className,
  ...props
}: SelectFieldProps) {
  return (
    <FieldFrame label={label} tone={tone} className={className}>
      {/* As margens negativas estendem a área de clique até as bordas. */}
      <select
        className="-mr-[39px] -ml-[15px] h-full min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent pr-[39px] pl-[15px] outline-none disabled:cursor-not-allowed [&>option]:bg-surface [&>option]:text-foreground"
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Icon name="keyboard_arrow_down" className="pointer-events-none" />
    </FieldFrame>
  );
}
