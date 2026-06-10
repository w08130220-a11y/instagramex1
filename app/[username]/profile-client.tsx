"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  BadgeCheck,
  Bookmark,
  Camera,
  Grid3X3,
  Heart,
  MessageCircle,
  Settings,
  UserSquare,
} from "lucide-react"
import {
  CURRENT_USER,
  EXPLORE_POSTS,
  POSTS,
  getUser,
  type Post,
} from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { cn, formatCount } from "@/lib/utils"
import { Avatar } from "@/components/avatar"
import { FollowButton } from "@/components/follow-button"
import { PostModal } from "@/components/post-modal"

type Tab = "posts" | "saved" | "tagged"

export function ProfileClient({ username }: { username: string }) {
  const user = getUser(username)
  const isMe = username === CURRENT_USER.username
  const following = useIgStore((s) => !!s.following[username])
  const myPosts = useIgStore((s) => s.myPosts)
  const savedPosts = useIgStore((s) => s.savedPosts)
  const [tab, setTab] = useState<Tab>("posts")
  const [activePost, setActivePost] = useState<Post | null>(null)

  const userPosts = useMemo(() => {
    const all = [...(isMe ? myPosts : []), ...POSTS, ...EXPLORE_POSTS]
    return all.filter((p) => p.username === username)
  }, [username, isMe, myPosts])

  const saved = useMemo(
    () =>
      [...myPosts, ...POSTS, ...EXPLORE_POSTS].filter(
        (p) => savedPosts[p.id]
      ),
    [myPosts, savedPosts]
  )

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 px-4 text-center">
        <h1 className="text-xl font-semibold">很抱歉，無法取得這個頁面。</h1>
        <p className="text-sm text-iggray">
          你點擊的連結可能已經失效，或這個帳號不存在。
        </p>
        <Link href="/" className="pt-2 text-sm font-semibold text-igblue">
          返回 Instagram 首頁
        </Link>
      </div>
    )
  }

  const followers = user.followers + (following ? 1 : 0)
  const gridPosts = tab === "saved" ? saved : tab === "posts" ? userPosts : []

  return (
    <div className="mx-auto max-w-[935px] px-4 pt-6 sm:pt-10">
      {/* 個人資料區 */}
      <header className="flex items-start gap-6 pb-8 sm:items-center sm:gap-12 sm:px-8">
        <div className="shrink-0">
          <span className="sm:hidden">
            <Avatar src={user.avatar} alt={user.username} size={88} />
          </span>
          <span className="hidden sm:block">
            <Avatar src={user.avatar} alt={user.username} size={150} />
          </span>
        </div>
        <div className="min-w-0 flex-1 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="flex items-center gap-1.5 text-xl">
              {user.username}
              {user.verified && (
                <BadgeCheck size={18} className="fill-igblue text-white" />
              )}
            </h1>
            {isMe ? (
              <>
                <button
                  type="button"
                  className="rounded-lg bg-neutral-200 px-4 py-1.5 text-sm font-semibold hover:bg-neutral-300"
                >
                  編輯個人檔案
                </button>
                <Settings size={24} />
              </>
            ) : (
              <>
                <FollowButton username={user.username} />
                <Link
                  href="/messages"
                  className="rounded-lg bg-neutral-200 px-4 py-1.5 text-sm font-semibold hover:bg-neutral-300"
                >
                  發送訊息
                </Link>
              </>
            )}
          </div>

          <div className="flex gap-6 text-sm sm:gap-10 sm:text-base">
            <p>
              <span className="font-semibold">{userPosts.length}</span> 則貼文
            </p>
            <p>
              <span className="font-semibold">{formatCount(followers)}</span>{" "}
              位粉絲
            </p>
            <p>
              <span className="font-semibold">
                {formatCount(user.following)}
              </span>{" "}
              追蹤中
            </p>
          </div>

          <div className="text-sm">
            <p className="font-semibold">{user.name}</p>
            <p className="whitespace-pre-line">{user.bio}</p>
          </div>
        </div>
      </header>

      {/* 分頁 */}
      <div className="flex justify-center gap-12 border-t border-igborder text-xs font-semibold tracking-widest text-iggray">
        <TabButton
          active={tab === "posts"}
          onClick={() => setTab("posts")}
          icon={<Grid3X3 size={12} />}
          label="貼文"
        />
        {isMe && (
          <TabButton
            active={tab === "saved"}
            onClick={() => setTab("saved")}
            icon={<Bookmark size={12} />}
            label="已儲存"
          />
        )}
        <TabButton
          active={tab === "tagged"}
          onClick={() => setTab("tagged")}
          icon={<UserSquare size={12} />}
          label="被標註"
        />
      </div>

      {/* 貼文網格 */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-3 gap-1 pt-1 pb-10">
          {gridPosts.map((post) => (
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
      ) : (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <div className="flex size-16 items-center justify-center rounded-full border-2 border-black">
            {tab === "saved" ? (
              <Bookmark size={28} strokeWidth={1.5} />
            ) : (
              <Camera size={28} strokeWidth={1.5} />
            )}
          </div>
          <p className="text-2xl font-bold">
            {tab === "saved" ? "尚未儲存任何貼文" : "尚無貼文"}
          </p>
          {tab === "saved" && (
            <p className="text-sm text-iggray">
              在貼文上點擊珍藏圖示，就會顯示在這裡。
            </p>
          )}
        </div>
      )}

      {activePost && (
        <PostModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </div>
  )
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "-mt-px flex items-center gap-1.5 border-t py-4",
        active ? "border-black text-black" : "border-transparent"
      )}
    >
      {icon}
      {label}
    </button>
  )
}
