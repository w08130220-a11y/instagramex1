"use client"

import Link from "next/link"
import { NOTIFICATIONS, getUser } from "@/lib/data"
import { Avatar } from "@/components/avatar"
import { FollowButton } from "@/components/follow-button"

export function NotificationsPanel({ onClose }: { onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-30" onClick={onClose} />
      <aside className="fixed inset-y-0 left-0 z-30 w-full bg-white shadow-xl md:left-[72px] md:w-[397px] md:rounded-r-2xl md:border-r md:border-igborder">
        <div className="px-6 pt-6 pb-3">
          <h2 className="text-2xl font-semibold">通知</h2>
        </div>
        <div className="overflow-y-auto px-2 pb-6">
          <p className="px-4 py-2 text-base font-semibold">本週</p>
          {NOTIFICATIONS.map((n) => {
            const user = getUser(n.username)
            if (!user) return null
            return (
              <div
                key={n.id}
                className="flex items-center gap-3 rounded-lg px-4 py-2 hover:bg-neutral-50"
              >
                <Link href={`/${n.username}`} onClick={onClose}>
                  <Avatar src={user.avatar} alt={n.username} size={44} />
                </Link>
                <p className="min-w-0 flex-1 text-sm leading-snug">
                  <Link
                    href={`/${n.username}`}
                    onClick={onClose}
                    className="font-semibold"
                  >
                    {n.username}
                  </Link>{" "}
                  {n.text}{" "}
                  <span className="text-iggray">{n.timeAgo}</span>
                </p>
                {n.type === "follow" ? (
                  <FollowButton username={n.username} />
                ) : (
                  n.postImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={n.postImage}
                      alt=""
                      className="size-11 shrink-0 rounded object-cover"
                    />
                  )
                )}
              </div>
            )
          })}
        </div>
      </aside>
    </>
  )
}
