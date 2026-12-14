"use client";

import { type ComponentProps, useState } from "react";
import { FieldFrame, type FieldTone } from "@/components/atoms/field-frame";
import { Icon } from "@/components/atoms/icon";
import { Input } from "@/components/atoms/input";

type DateFieldProps = Omit<
  ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "placeholder"
> & {
  label: string;
  /** Texto exibido enquanto não há data. */
  placeholder?: string;
  tone?: FieldTone;
  /** Datas no formato AAAA-MM-DD. */
  value?: string;
  defaultValue?: string;
};

/** Usa o calendário nativo, que abre com um clique em qualquer ponto do campo. */
export function DateField({
  label,
  placeholder = "Data",
  tone,
  className = "",
  value,
  defaultValue,
  onChange,
  ...props
}: DateFieldProps) {
  const [typed, setTyped] = useState(defaultValue ?? "");
  const empty = !(value ?? typed);

  return (
    // Largura mínima para a data completa; o campo vazio do Figma tem 128px.
    <FieldFrame label={label} tone={tone} className={`min-w-40 ${className}`}>
      <Icon name="calendar_month" className="pointer-events-none" />
      <Input
        type="date"
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        onChange={(event) => {
          setTyped(event.target.value);
          onChange?.(event);
        }}
        // O input date não aceita placeholder: o "dd/mm/aaaa" nativo fica
        // transparente até o campo receber foco. As margens negativas estendem
        // a área de clique até as bordas.
        className={`peer -mr-[15px] -ml-[39px] pr-[15px] pl-[39px] [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:m-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 ${empty ? "not-focus:text-transparent" : ""}`}
        {...props}
      />
      {empty && (
        <span
          aria-hidden
          className="pointer-events-none absolute left-[39px] peer-focus:hidden"
        >
          {placeholder}
        </span>
      )}
    </FieldFrame>
  );
}
