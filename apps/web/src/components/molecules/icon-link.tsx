import Link from "next/link";
import type { ComponentProps } from "react";
import { Icon, type IconName } from "@/components/atoms/icon";

type IconLinkProps = ComponentProps<typeof Link> & { icon: IconName };

export function IconLink({
  icon,
  className = "",
  children,
  ...props
}: IconLinkProps) {
  return (
    <Link
      className={`inline-flex items-center gap-2 rounded-sm text-base leading-normal text-muted underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}
      {...props}
    >
      <Icon name={icon} />
      {children}
    </Link>
  );
}
