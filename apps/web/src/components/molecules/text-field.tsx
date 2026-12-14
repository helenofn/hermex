import type { ComponentProps } from "react";
import { FieldFrame, type FieldTone } from "@/components/atoms/field-frame";
import { Icon, type IconName } from "@/components/atoms/icon";
import { Input } from "@/components/atoms/input";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  icon: IconName;
  tone?: FieldTone;
};

/** Campo de texto com ícone. O `className` vai para a moldura. */
export function TextField({
  label,
  icon,
  tone,
  className,
  placeholder = label,
  ...props
}: TextFieldProps) {
  return (
    <FieldFrame label={label} tone={tone} className={className}>
      <Icon name={icon} />
      <Input placeholder={placeholder} {...props} />
    </FieldFrame>
  );
}
