"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Comment, Message, Post } from "@/lib/data"

interface IgState {
  likedPosts: Record<string, boolean>
  savedPosts: Record<string, boolean>
  likedReels: Record<string, boolean>
  following: Record<string, boolean>
  viewedStories: Record<string, boolean>
  /** 使用者新增的留言，依貼文 id 分組 */
  myComments: Record<string, Comment[]>
  /** 使用者建立的貼文（顯示在動態與個人檔案最前面） */
  myPosts: Post[]
  /** 使用者送出的私訊，依對話 id 分組 */
  myMessages: Record<string, Message[]>
  toggleLike: (postId: string) => void
  toggleSave: (postId: string) => void
  toggleReelLike: (reelId: string) => void
  toggleFollow: (username: string) => void
  markStoryViewed: (storyId: string) => void
  addComment: (postId: string, comment: Comment) => void
  addPost: (post: Post) => void
  sendMessage: (conversationId: string, message: Message) => void
}

function toggle(record: Record<string, boolean>, key: string) {
  return { ...record, [key]: !record[key] }
}

export const useIgStore = create<IgState>()(
  persist(
    (set) => ({
      likedPosts: {},
      savedPosts: {},
      likedReels: {},
      following: {},
      viewedStories: {},
      myComments: {},
      myPosts: [],
      myMessages: {},
      toggleLike: (postId) =>
        set((s) => ({ likedPosts: toggle(s.likedPosts, postId) })),
      toggleSave: (postId) =>
        set((s) => ({ savedPosts: toggle(s.savedPosts, postId) })),
      toggleReelLike: (reelId) =>
        set((s) => ({ likedReels: toggle(s.likedReels, reelId) })),
      toggleFollow: (username) =>
        set((s) => ({ following: toggle(s.following, username) })),
      markStoryViewed: (storyId) =>
        set((s) => ({
          viewedStories: { ...s.viewedStories, [storyId]: true },
        })),
      addComment: (postId, comment) =>
        set((s) => ({
          myComments: {
            ...s.myComments,
            [postId]: [...(s.myComments[postId] ?? []), comment],
          },
        })),
      addPost: (post) => set((s) => ({ myPosts: [post, ...s.myPosts] })),
      sendMessage: (conversationId, message) =>
        set((s) => ({
          myMessages: {
            ...s.myMessages,
            [conversationId]: [
              ...(s.myMessages[conversationId] ?? []),
              message,
            ],
          },
        })),
    }),
    {
      name: "ig-clone-store",
      storage: createJSONStorage(() => localStorage),
      // 由 StoreHydration 在 client mount 後再 rehydrate，避免 SSR 不一致
      skipHydration: true,
    }
  )
)
