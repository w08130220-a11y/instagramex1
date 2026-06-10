"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { STORIES, getUser } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/avatar"

const STORY_DURATION = 5000

export function StoryViewer({
  startIndex,
  onClose,
}: {
  startIndex: number
  onClose: () => void
}) {
  const [index, setIndex] = useState(startIndex)
  const markStoryViewed = useIgStore((s) => s.markStoryViewed)
  const story = STORIES[index]
  const user = getUser(story.username)

  const goNext = useCallback(() => {
    setIndex((i) => {
      if (i >= STORIES.length - 1) {
        onClose()
        return i
      }
      return i + 1
    })
  }, [onClose])

  const goPrev = () => setIndex((i) => Math.max(0, i - 1))

  useEffect(() => {
    markStoryViewed(STORIES[index].id)
    const timer = setTimeout(goNext, STORY_DURATION)
    return () => clearTimeout(timer)
  }, [index, goNext, markStoryViewed])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") goNext()
      if (e.key === "ArrowLeft") goPrev()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [goNext, onClose])

  if (!user) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900">
      <button
        type="button"
        className="absolute top-4 right-4 z-10 text-white"
        aria-label="關閉"
        onClick={onClose}
      >
        <X size={28} />
      </button>

      <div className="relative h-full max-h-[90vh] w-full max-w-[420px] overflow-hidden bg-black sm:rounded-xl">
        {/* 進度條 */}
        <div className="absolute inset-x-2 top-2 z-10 flex gap-1">
          {STORIES.map((s, i) => (
            <div
              key={s.id}
              className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <div
                key={`${s.id}-${i === index}`}
                className={cn(
                  "h-full bg-white",
                  i < index && "w-full",
                  i === index && "animate-story-progress"
                )}
              />
            </div>
          ))}
        </div>

        {/* 使用者資訊 */}
        <div className="absolute inset-x-0 top-5 z-10 flex items-center gap-2 px-3 py-2">
          <Avatar src={user.avatar} alt={story.username} size={32} />
          <span className="text-sm font-semibold text-white">
            {story.username}
          </span>
          <span className="text-sm text-white/70">{story.timeAgo}</span>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={story.image}
          alt={`${story.username} 的限時動態`}
          className="h-full w-full object-cover"
        />

        {/* 左右點擊區 */}
        <button
          type="button"
          className="absolute inset-y-0 left-0 w-1/3"
          aria-label="上一則"
          onClick={goPrev}
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 w-1/3"
          aria-label="下一則"
          onClick={goNext}
        />

        {/* 回覆列 */}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-3">
          <input
            placeholder={`回覆 ${story.username}……`}
            className="flex-1 rounded-full border border-white/60 bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-white/70"
          />
        </div>
      </div>

      {index > 0 && (
        <button
          type="button"
          aria-label="上一則"
          onClick={goPrev}
          className="absolute left-4 hidden rounded-full bg-white/20 p-1.5 text-white sm:block"
        >
          <ChevronLeft size={22} />
        </button>
      )}
      {index < STORIES.length - 1 && (
        <button
          type="button"
          aria-label="下一則"
          onClick={goNext}
          className="absolute right-4 hidden rounded-full bg-white/20 p-1.5 text-white sm:block"
        >
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  )
}
