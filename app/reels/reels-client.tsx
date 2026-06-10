"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Music,
  Play,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react"
import { REELS, getUser, type Reel } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { cn, formatCount } from "@/lib/utils"
import { Avatar } from "@/components/avatar"
import { FollowButton } from "@/components/follow-button"

function ReelCard({
  reel,
  muted,
  onToggleMute,
}: {
  reel: Reel
  muted: boolean
  onToggleMute: () => void
}) {
  const user = getUser(reel.username)
  const liked = useIgStore((s) => !!s.likedReels[reel.id])
  const toggleReelLike = useIgStore((s) => s.toggleReelLike)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  // 滑到畫面中才播放，離開就暫停
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => setPaused(true))
        } else {
          video.pause()
          video.currentTime = 0
        }
      },
      { threshold: 0.6 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
      setPaused(false)
    } else {
      video.pause()
      setPaused(true)
    }
  }

  if (!user) return null

  return (
    <section className="flex h-[calc(100dvh-48px)] snap-start items-center justify-center gap-4 md:h-dvh">
      <div className="relative h-full max-h-[90vh] w-full max-w-[420px] overflow-hidden bg-black sm:rounded-xl">
        <video
          ref={videoRef}
          src={reel.video}
          loop
          muted={muted}
          playsInline
          preload="metadata"
          onClick={togglePlay}
          className="h-full w-full object-cover"
        />
        {paused && (
          <button
            type="button"
            aria-label="播放"
            onClick={togglePlay}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <Play size={64} className="fill-white/80 text-white/80" />
          </button>
        )}
        <button
          type="button"
          aria-label={muted ? "開啟聲音" : "靜音"}
          onClick={onToggleMute}
          className="absolute top-4 right-4 rounded-full bg-black/50 p-2 text-white"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* 文字覆蓋層 */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-16 text-white">
          <div className="flex items-center gap-2 pb-2">
            <Link href={`/${reel.username}`}>
              <Avatar src={user.avatar} alt={reel.username} size={32} />
            </Link>
            <Link
              href={`/${reel.username}`}
              className="text-sm font-semibold"
            >
              {reel.username}
            </Link>
            <FollowButton
              username={reel.username}
              className="ml-1 border border-white/70 bg-transparent px-2.5 py-1 text-xs hover:bg-white/10"
            />
          </div>
          <p className="line-clamp-2 pb-2 text-sm">{reel.caption}</p>
          <p className="flex items-center gap-1.5 text-xs text-white/80">
            <Music size={12} /> {reel.audio}
          </p>
        </div>

        {/* 手機版動作列（覆蓋在影片右側） */}
        <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 text-white md:hidden">
          <ReelActions
            reel={reel}
            liked={liked}
            onLike={() => toggleReelLike(reel.id)}
            light
          />
        </div>
      </div>

      {/* 桌面版動作列（影片右邊） */}
      <div className="hidden flex-col items-center gap-5 md:flex">
        <ReelActions
          reel={reel}
          liked={liked}
          onLike={() => toggleReelLike(reel.id)}
        />
      </div>
    </section>
  )
}

function ReelActions({
  reel,
  liked,
  onLike,
  light = false,
}: {
  reel: Reel
  liked: boolean
  onLike: () => void
  light?: boolean
}) {
  const count = (n: number) => (
    <span className="text-xs font-semibold">{formatCount(n)}</span>
  )
  return (
    <>
      <button
        type="button"
        aria-label={liked ? "收回讚" : "讚"}
        onClick={onLike}
        className={cn(
          "flex flex-col items-center gap-1",
          liked && "animate-like-pop"
        )}
      >
        <Heart size={26} className={cn(liked && "fill-igred text-igred")} />
        {count(reel.likes + (liked ? 1 : 0))}
      </button>
      <button
        type="button"
        aria-label="留言"
        className="flex flex-col items-center gap-1"
      >
        <MessageCircle size={26} />
        {count(reel.comments)}
      </button>
      <Send size={26} aria-label="分享" />
      <Bookmark size={26} aria-label="珍藏" />
      <MoreHorizontal size={26} className={cn(light && "hidden")} />
    </>
  )
}

export function ReelsClient() {
  const [muted, setMuted] = useState(true)

  return (
    <div className="no-scrollbar h-[calc(100dvh-48px)] snap-y snap-mandatory overflow-y-auto md:h-dvh">
      {REELS.map((reel) => (
        <ReelCard
          key={reel.id}
          reel={reel}
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
        />
      ))}
    </div>
  )
}
