import Image from "next/image";

type AvatarProps = { name: string; picture?: string | null; size?: number };

/** Decorativo: o nome do usuário sempre aparece em texto ao lado. */
export function Avatar({ name, picture, size = 36 }: AvatarProps) {
  if (picture) {
    return (
      <Image
        src={picture}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full"
      />
    );
  }
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand font-medium text-brand-foreground"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}
