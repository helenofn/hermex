import { Avatar } from "@/components/atoms/avatar";
import { SignOutButton } from "./sign-out-button";

type UserMenuProps = { name: string; picture?: string | null };

export function UserMenu({ name, picture }: UserMenuProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar name={name} picture={picture} />
      <span className="hidden truncate text-sm sm:block">{name}</span>
      <SignOutButton />
    </div>
  );
}
