"use client"

import Link from "next/link"
import { CURRENT_USER, SUGGESTED_USERS } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { Avatar } from "@/components/avatar"

export function Suggestions() {
  const following = useIgStore((s) => s.following)
  const toggleFollow = useIgStore((s) => s.toggleFollow)

  return (
    <aside className="sticky top-8 hidden w-[320px] shrink-0 lg:block">
      <div className="flex items-center gap-3">
        <Link href={`/${CURRENT_USER.username}`}>
          <Avatar
            src={CURRENT_USER.avatar}
            alt={CURRENT_USER.username}
            size={44}
          />
        </Link>
        <div className="min-w-0 flex-1 text-sm">
          <Link
            href={`/${CURRENT_USER.username}`}
            className="block truncate font-semibold"
          >
            {CURRENT_USER.username}
          </Link>
          <p className="truncate text-iggray">{CURRENT_USER.name}</p>
        </div>
        <button type="button" className="text-xs font-semibold text-igblue">
          切換
        </button>
      </div>

      <div className="flex items-center justify-between pt-6 pb-3">
        <p className="text-sm font-semibold text-iggray">為你推薦</p>
        <button type="button" className="text-xs font-semibold">
          查看全部
        </button>
      </div>

      <div className="space-y-3">
        {SUGGESTED_USERS.map((user) => (
          <div key={user.username} className="flex items-center gap-3">
            <Link href={`/${user.username}`}>
              <Avatar src={user.avatar} alt={user.username} size={44} />
            </Link>
            <div className="min-w-0 flex-1 text-sm">
              <Link
                href={`/${user.username}`}
                className="block truncate font-semibold"
              >
                {user.username}
              </Link>
              <p className="truncate text-xs text-iggray">
                {following[user.username] ? "你已追蹤" : "為你推薦"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleFollow(user.username)}
              className="text-xs font-semibold text-igblue hover:text-black"
            >
              {following[user.username] ? "追蹤中" : "追蹤"}
            </button>
          </div>
        ))}
      </div>

      <p className="pt-8 text-xs leading-relaxed text-neutral-300">
        關於 · 說明 · 隱私 · 條款
        <br />© 2026 INSTAGRAM CLONE — 教學示範專案
      </p>
    </aside>
  )
}
