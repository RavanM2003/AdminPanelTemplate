import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { getInitials } from "@/lib/utils";

export function Avatar({ className = "", name, src }) {
  return (
    <AvatarPrimitive.Root className={`relative inline-flex h-11 w-11 shrink-0 overflow-hidden rounded-2xl ${className}`}>
      <AvatarPrimitive.Image src={src} alt={name} className="h-full w-full object-cover" />
      <AvatarPrimitive.Fallback className="flex h-full w-full items-center justify-center bg-slate-900 text-xs font-semibold text-white">
        {getInitials(name)}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
