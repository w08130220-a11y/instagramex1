"use client"

import { useMemo, useState } from "react"
import { Heart, MessageCircle, Search } from "lucide-react"
import { EXPLORE_POSTS, USERS, type Post } from "@/lib/data"
import { formatCount } from "@/lib/utils"
import { PostModal } from "@/components/post-modal"

export function ExploreClient() {
  const [activePost, setActivePost] = useState<Post | null>(null)
  const [query, setQuery] = useState("")

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return EXPLORE_POSTS
    const matchedUsers = new Set(
      USERS.filter(
        (u) =>
          u.username.toLowerCase().includes(q) ||
          u.name.toLowerCase().includes(q)
      ).map((u) => u.username)
    )
    return EXPLORE_POSTS.filter(
      (p) =>
        p.caption.toLowerCase().includes(q) || matchedUsers.has(p.username)
    )
  }, [query])

  return (
    <div className="mx-auto max-w-[935px] px-1 pt-2 sm:px-4 sm:pt-6">
      {/* 手機版搜尋列 */}
      <div className="relative mx-2 mb-3 md:hidden">
        <Search
          size={16}
          className="absolute top-1/2 left-3 -translate-y-1/2 text-iggray"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜尋"
          className="w-full rounded-lg bg-neutral-100 py-2 pr-4 pl-9 text-[15px] outline-none placeholder:text-iggray"
        />
      </div>

      <div className="grid grid-cols-3 gap-1">
        {posts.map((post) => (
          <button
            key={post.id}
            type="button"
            onClick={() => setActivePost(post)}
            className="group relative aspect-square overflow-hidden bg-neutral-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.images[0]}
              alt={post.caption}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 hidden items-center justify-center gap-6 bg-black/30 text-sm font-semibold text-white group-hover:flex">
              <span className="flex items-center gap-1.5">
                <Heart size={18} className="fill-white" />
                {formatCount(post.likes)}
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle size={18} className="fill-white" />
                {post.comments.length}
              </span>
            </div>
          </button>
        ))}
      </div>
      {posts.length === 0 && (
        <p className="py-16 text-center text-sm text-iggray">
          找不到「{query}」的相關貼文
        </p>
      )}

      {activePost && (
        <PostModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </div>
  )
}
