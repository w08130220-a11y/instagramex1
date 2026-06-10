"use client"

import { cn } from "@/lib/utils"

export function Avatar({
  src,
  alt,
  size = 32,
  ring = false,
  viewed = false,
  className,
}: {
  src: string
  alt: string
  size?: number
  /** 顯示限時動態漸層外框 */
  ring?: boolean
  /** 已看過的限時動態（灰框） */
  viewed?: boolean
  className?: string
}) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn("rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  )

  if (!ring) return img

  return (
    <span
      className={cn(
        "inline-flex rounded-full p-[2px]",
        viewed ? "bg-igborder" : "story-ring"
      )}
    >
      <span className="rounded-full bg-white p-[2px]">{img}</span>
    </span>
  )
}
