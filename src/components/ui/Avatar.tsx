import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface AvatarProps {
  key?: React.Key;
  className?: string;
  src?: string;
  alt?: string;
  fallback?: string;
  title?: string;
}

export function Avatar({ className, src, fallback, alt, title }: AvatarProps) {
  const [error, setError] = React.useState(false);

  return (
    <div className={cn("relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white", className)}>
      {src && !error ? (
        <img
          className="aspect-square h-full w-full object-cover"
          src={src}
          alt={alt}
          title={title}
          onError={() => setError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gray-100 text-xs font-medium text-gray-600">
          {fallback || alt?.charAt(0) || '?'}
        </div>
      )}
    </div>
  )
}

export function AvatarGroup({ children, max = 3, className }: { children: React.ReactNode, max?: number, className?: string }) {
  const avatars = React.Children.toArray(children);
  const visible = avatars.slice(0, max);
  const hidden = avatars.length - max;

  return (
    <div className={cn("flex -space-x-2", className)}>
      {visible}
      {hidden > 0 && (
        <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white bg-gray-50 text-xs font-medium text-gray-600">
          +{hidden}
        </div>
      )}
    </div>
  )
}
