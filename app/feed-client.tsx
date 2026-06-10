"use client"

import { useState } from "react"
import { POSTS, type Post } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { MobileHeader } from "@/components/mobile-header"
import { StoriesBar } from "@/components/stories-bar"
import { PostCard } from "@/components/post-card"
import { PostModal } from "@/components/post-modal"
import { Suggestions } from "@/components/suggestions"

export function FeedClient() {
  const myPosts = useIgStore((s) => s.myPosts)
  const [activePost, setActivePost] = useState<Post | null>(null)

  const posts = [...myPosts, ...POSTS]

  return (
    <>
      <MobileHeader />
      <div className="mx-auto flex max-w-[940px] justify-center gap-16 px-0 sm:px-4 lg:pt-4">
        <div className="w-full max-w-[470px]">
          <StoriesBar />
          <div className="flex flex-col gap-5">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onOpenComments={setActivePost}
              />
            ))}
          </div>
          <p className="py-10 text-center text-sm text-iggray">
            你已看完所有貼文 ✨
          </p>
        </div>
        <Suggestions />
      </div>
      {activePost && (
        <PostModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </>
  )
}
