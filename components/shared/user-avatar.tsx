import Image from "next/image";
import { User } from "lucide-react";

type UserAvatarProps = {
  name: string;
  src?: string | null;
};

export function UserAvatar({ name, src }: UserAvatarProps) {
  if (src) {
    return <Image src={src} alt={name} width={32} height={32} className="h-8 w-8 rounded-full object-cover" />;
  }

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
      {initials || <User className="h-4 w-4" />}
    </div>
  );
}
