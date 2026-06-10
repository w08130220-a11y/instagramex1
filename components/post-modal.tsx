"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BadgeCheck,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Send,
  X,
} from "lucide-react"
import { CURRENT_USER, getUser, type Post } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { cn, formatCount } from "@/lib/utils"
import { Avatar } from "@/components/avatar"

export function PostModal({
  post,
  onClose,
}: {
  post: Post
  onClose: () => void
}) {
  const user = getUser(post.username)
  const liked = useIgStore((s) => !!s.likedPosts[post.id])
  const saved = useIgStore((s) => !!s.savedPosts[post.id])
  const myComments = useIgStore((s) => s.myComments[post.id])
  const toggleLike = useIgStore((s) => s.toggleLike)
  const toggleSave = useIgStore((s) => s.toggleSave)
  const addComment = useIgStore((s) => s.addComment)

  const [imageIndex, setImageIndex] = useState(0)
  const [draft, setDraft] = useState("")

  const likeCount = post.likes + (liked ? 1 : 0)
  const allComments = [...post.comments, ...(myComments ?? [])]

  const submitComment = () => {
    const text = draft.trim()
    if (!text) return
    addComment(post.id, {
      id: `mc-${Date.now()}`,
      username: CURRENT_USER.username,
      text,
      timeAgo: "剛剛",
      likes: 0,
    })
    setDraft("")
  }

  const header = user && (
    <div className="flex items-center gap-3 border-b border-igborder px-4 py-3">
      <Link href={`/${post.username}`} onClick={onClose}>
        <Avatar src={user.avatar} alt={post.username} size={32} />
      </Link>
      <p className="flex items-center gap-1 text-sm font-semibold">
        <Link href={`/${post.username}`} onClick={onClose}>
          {post.username}
        </Link>
        {user.verified && (
          <BadgeCheck size={14} className="fill-igblue text-white" />
        )}
      </p>
      {post.location && (
        <span className="text-xs text-iggray">{post.location}</span>
      )}
    </div>
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-2 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute top-4 right-4 text-white"
        aria-label="關閉"
        onClick={onClose}
      >
        <X size={28} />
      </button>

      <div
        className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-md bg-white md:h-[min(90vh,800px)] md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 圖片區 */}
        <div className="relative flex items-center justify-center bg-black md:flex-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.images[imageIndex]}
            alt={post.caption}
            className="max-h-[45vh] w-full object-contain md:max-h-full md:h-full"
          />
          {post.images.length > 1 && (
            <>
              {imageIndex > 0 && (
                <button
                  type="button"
                  aria-label="上一張"
                  onClick={() => setImageIndex((i) => i - 1)}
                  className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/80 p-1"
                >
                  <ChevronLeft size={18} />
                </button>
              )}
              {imageIndex < post.images.length - 1 && (
                <button
                  type="button"
                  aria-label="下一張"
                  onClick={() => setImageIndex((i) => i + 1)}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/80 p-1"
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </>
          )}
        </div>

        {/* 留言區 */}
        <div className="flex min-h-0 flex-col md:w-[400px] md:shrink-0">
          {header}

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {post.caption && user && (
              <div className="flex gap-3">
                <Avatar src={user.avatar} alt={post.username} size={32} />
                <p className="text-sm leading-snug">
                  <span className="mr-1.5 font-semibold">{post.username}</span>
                  {post.caption}
                  <span className="mt-1 block text-xs text-iggray">
                    {post.timeAgo}
                  </span>
                </p>
              </div>
            )}
            {allComments.map((c) => {
              const cUser = getUser(c.username)
              return (
                <div key={c.id} className="flex gap-3">
                  <Link href={`/${c.username}`} onClick={onClose}>
                    <Avatar
                      src={cUser?.avatar ?? CURRENT_USER.avatar}
                      alt={c.username}
                      size={32}
                    />
                  </Link>
                  <p className="text-sm leading-snug">
                    <Link
                      href={`/${c.username}`}
                      onClick={onClose}
                      className="mr-1.5 font-semibold"
                    >
                      {c.username}
                    </Link>
                    {c.text}
                    <span className="mt-1 block text-xs text-iggray">
                      {c.timeAgo}
                      {c.likes > 0 && ` · ${c.likes} 個讚`}
                    </span>
                  </p>
                </div>
              )
            })}
            {allComments.length === 0 && !post.caption && (
              <p className="py-8 text-center text-sm text-iggray">
                還沒有留言。
              </p>
            )}
          </div>

          <div className="border-t border-igborder px-4 py-3">
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label={liked ? "收回讚" : "讚"}
                onClick={() => toggleLike(post.id)}
                className={cn(liked && "animate-like-pop")}
              >
                <Heart
                  size={26}
                  className={cn(liked && "fill-igred text-igred")}
                />
              </button>
              <MessageCircle size={26} />
              <Send size={26} />
              <button
                type="button"
                aria-label={saved ? "取消珍藏" : "珍藏"}
                onClick={() => toggleSave(post.id)}
                className="ml-auto"
              >
                <Bookmark size={26} className={cn(saved && "fill-black")} />
              </button>
            </div>
            <p className="pt-2 text-sm font-semibold">
              {formatCount(likeCount)} 個讚
            </p>
            <p className="pt-0.5 text-xs text-iggray">{post.timeAgo}</p>
            <div className="flex items-center gap-2 pt-3">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitComment()}
                placeholder="留言……"
                className="min-w-0 flex-1 text-sm outline-none placeholder:text-iggray"
              />
              {draft.trim() && (
                <button
                  type="button"
                  onClick={submitComment}
                  className="text-sm font-semibold text-igblue"
                >
                  發佈
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
