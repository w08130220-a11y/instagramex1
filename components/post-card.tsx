"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import {
  BadgeCheck,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  Smile,
} from "lucide-react"
import { CURRENT_USER, STORIES, getUser, type Post } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { cn, formatCount } from "@/lib/utils"
import { Avatar } from "@/components/avatar"

export function PostCard({
  post,
  onOpenComments,
}: {
  post: Post
  onOpenComments: (post: Post) => void
}) {
  const user = getUser(post.username)
  const liked = useIgStore((s) => !!s.likedPosts[post.id])
  const saved = useIgStore((s) => !!s.savedPosts[post.id])
  const myComments = useIgStore((s) => s.myComments[post.id])
  const toggleLike = useIgStore((s) => s.toggleLike)
  const toggleSave = useIgStore((s) => s.toggleSave)
  const addComment = useIgStore((s) => s.addComment)

  const [imageIndex, setImageIndex] = useState(0)
  const [burst, setBurst] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [draft, setDraft] = useState("")
  const lastTap = useRef(0)

  if (!user) return null

  const hasStory = STORIES.some((s) => s.username === post.username)
  const likeCount = post.likes + (liked ? 1 : 0)
  const commentCount = post.comments.length + (myComments?.length ?? 0)

  const likeByDoubleTap = () => {
    if (!liked) toggleLike(post.id)
    setBurst(true)
    setTimeout(() => setBurst(false), 1000)
  }

  // 行動裝置沒有 onDoubleClick，自行偵測 300ms 內的兩次點擊
  const handleMediaTap = () => {
    const now = Date.now()
    if (now - lastTap.current < 300) likeByDoubleTap()
    lastTap.current = now
  }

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

  return (
    <article className="border-b border-igborder pb-5">
      {/* 標題列 */}
      <div className="flex items-center gap-3 px-3 py-2.5 sm:px-0">
        <Link href={`/${post.username}`}>
          <Avatar
            src={user.avatar}
            alt={post.username}
            size={32}
            ring={hasStory}
          />
        </Link>
        <div className="min-w-0 flex-1 text-sm leading-tight">
          <p className="flex items-center gap-1">
            <Link href={`/${post.username}`} className="font-semibold">
              {post.username}
            </Link>
            {user.verified && (
              <BadgeCheck size={14} className="fill-igblue text-white" />
            )}
            <span className="text-iggray">· {post.timeAgo}</span>
          </p>
          {post.location && (
            <p className="truncate text-xs text-iggray">{post.location}</p>
          )}
        </div>
        <button type="button" aria-label="更多選項">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* 圖片（輪播） */}
      <div
        className="relative select-none sm:overflow-hidden sm:rounded-sm"
        onClick={handleMediaTap}
        onDoubleClick={likeByDoubleTap}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.images[imageIndex]}
          alt={post.caption}
          className="aspect-square w-full bg-neutral-100 object-cover"
          draggable={false}
        />
        {burst && (
          <Heart
            size={96}
            className="animate-heart-burst absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-white text-white drop-shadow-lg"
          />
        )}
        {post.images.length > 1 && (
          <>
            {imageIndex > 0 && (
              <button
                type="button"
                aria-label="上一張"
                onClick={(e) => {
                  e.stopPropagation()
                  setImageIndex((i) => i - 1)
                }}
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/80 p-1 shadow"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            {imageIndex < post.images.length - 1 && (
              <button
                type="button"
                aria-label="下一張"
                onClick={(e) => {
                  e.stopPropagation()
                  setImageIndex((i) => i + 1)
                }}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/80 p-1 shadow"
              >
                <ChevronRight size={18} />
              </button>
            )}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
              {post.images.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "size-1.5 rounded-full",
                    i === imageIndex ? "bg-white" : "bg-white/50"
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* 動作列 */}
      <div className="flex items-center gap-4 px-3 pt-2 pb-1.5 sm:px-0">
        <button
          type="button"
          aria-label={liked ? "收回讚" : "讚"}
          onClick={() => toggleLike(post.id)}
          className={cn(liked && "animate-like-pop")}
        >
          <Heart
            size={26}
            className={cn(
              "transition-colors hover:text-iggray",
              liked && "fill-igred text-igred hover:text-igred"
            )}
          />
        </button>
        <button
          type="button"
          aria-label="留言"
          onClick={() => onOpenComments(post)}
        >
          <MessageCircle size={26} className="hover:text-iggray" />
        </button>
        <button type="button" aria-label="分享">
          <Send size={26} className="hover:text-iggray" />
        </button>
        <button
          type="button"
          aria-label={saved ? "取消珍藏" : "珍藏"}
          onClick={() => toggleSave(post.id)}
          className="ml-auto"
        >
          <Bookmark
            size={26}
            className={cn("hover:text-iggray", saved && "fill-black")}
          />
        </button>
      </div>

      <div className="space-y-1 px-3 text-sm sm:px-0">
        <p className="font-semibold">{formatCount(likeCount)} 個讚</p>

        <p className={cn(!expanded && "line-clamp-2")}>
          <Link href={`/${post.username}`} className="mr-1.5 font-semibold">
            {post.username}
          </Link>
          {post.caption}
        </p>
        {!expanded && post.caption.length > 40 && (
          <button
            type="button"
            className="text-iggray"
            onClick={() => setExpanded(true)}
          >
            顯示更多
          </button>
        )}

        {commentCount > 0 && (
          <button
            type="button"
            className="block text-iggray"
            onClick={() => onOpenComments(post)}
          >
            查看全部 {commentCount} 則留言
          </button>
        )}
        {myComments?.slice(-2).map((c) => (
          <p key={c.id}>
            <span className="mr-1.5 font-semibold">{c.username}</span>
            {c.text}
          </p>
        ))}

        <div className="flex items-center gap-2 pt-1">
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
              className="text-sm font-semibold text-igblue hover:text-igblue-hover"
            >
              發佈
            </button>
          )}
          <Smile size={14} className="text-iggray" />
        </div>
      </div>
    </article>
  )
}
