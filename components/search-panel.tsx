"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { USERS, CURRENT_USER } from "@/lib/data"
import { formatCount } from "@/lib/utils"
import { Avatar } from "@/components/avatar"

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const candidates = USERS.filter(
      (u) => u.username !== CURRENT_USER.username
    )
    if (!q) return candidates
    return candidates.filter(
      (u) =>
        u.username.toLowerCase().includes(q) ||
        u.name.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <>
      <div className="fixed inset-0 z-30" onClick={onClose} />
      <aside className="fixed inset-y-0 left-0 z-30 w-full bg-white shadow-xl md:left-[72px] md:w-[397px] md:rounded-r-2xl md:border-r md:border-igborder">
        <div className="border-b border-igborder px-6 pt-6 pb-6">
          <h2 className="mb-8 text-2xl font-semibold">搜尋</h2>
          <div className="relative">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋"
              className="w-full rounded-lg bg-neutral-100 py-2 pr-9 pl-4 text-[15px] outline-none placeholder:text-iggray"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-neutral-300 p-0.5 text-white"
                aria-label="清除"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
        <div className="overflow-y-auto px-2 py-3">
          {!query && (
            <p className="px-4 pb-2 text-base font-semibold">建議</p>
          )}
          {results.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-iggray">
              找不到「{query}」的相關結果
            </p>
          )}
          {results.map((user) => (
            <Link
              key={user.username}
              href={`/${user.username}`}
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg px-4 py-2 hover:bg-neutral-50"
            >
              <Avatar src={user.avatar} alt={user.username} size={44} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {user.username}
                </p>
                <p className="truncate text-sm text-iggray">
                  {user.name} · {formatCount(user.followers)} 位粉絲
                </p>
              </div>
            </Link>
          ))}
        </div>
      </aside>
    </>
  )
}
