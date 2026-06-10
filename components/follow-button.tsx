"use client"

import { useIgStore } from "@/lib/store"
import { cn } from "@/lib/utils"

export function FollowButton({
  username,
  className,
}: {
  username: string
  className?: string
}) {
  const following = useIgStore((s) => !!s.following[username])
  const toggleFollow = useIgStore((s) => s.toggleFollow)

  return (
    <button
      type="button"
      onClick={() => toggleFollow(username)}
      className={cn(
        "rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors",
        following
          ? "bg-neutral-200 text-black hover:bg-neutral-300"
          : "bg-igblue text-white hover:bg-igblue-hover",
        className
      )}
    >
      {following ? "追蹤中" : "追蹤"}
    </button>
  )
}
