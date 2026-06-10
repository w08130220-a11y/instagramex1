"use client"

import { useState } from "react"
import { STORIES, getUser } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { Avatar } from "@/components/avatar"
import { StoryViewer } from "@/components/story-viewer"

export function StoriesBar() {
  const viewedStories = useIgStore((s) => s.viewedStories)
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)

  return (
    <>
      <div className="no-scrollbar flex gap-4 overflow-x-auto px-3 py-4 sm:px-0">
        {STORIES.map((story, i) => {
          const user = getUser(story.username)
          if (!user) return null
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => setViewerIndex(i)}
              className="flex w-[68px] shrink-0 flex-col items-center gap-1"
            >
              <Avatar
                src={user.avatar}
                alt={story.username}
                size={56}
                ring
                viewed={!!viewedStories[story.id]}
              />
              <span className="w-full truncate text-xs">
                {story.username}
              </span>
            </button>
          )
        })}
      </div>
      {viewerIndex !== null && (
        <StoryViewer
          startIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </>
  )
}
