"use client"

import { useRef, useState } from "react"
import { ArrowLeft, ImagePlus, X } from "lucide-react"
import { CURRENT_USER, type Post } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { Avatar } from "@/components/avatar"

export function CreateModal({ onClose }: { onClose: () => void }) {
  const addPost = useIgStore((s) => s.addPost)
  const [image, setImage] = useState<string | null>(null)
  const [caption, setCaption] = useState("")
  const [shared, setShared] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const pickFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result as string)
    reader.readAsDataURL(file)
  }

  const useRandomImage = () => {
    setImage(`https://picsum.photos/seed/new-${Date.now()}/1080/1080`)
  }

  const share = () => {
    if (!image) return
    const post: Post = {
      id: `my-${Date.now()}`,
      username: CURRENT_USER.username,
      images: [image],
      caption,
      likes: 0,
      comments: [],
      timeAgo: "剛剛",
    }
    try {
      addPost(post)
    } catch {
      // localStorage 容量不足時（大圖 dataURL）仍讓流程繼續
    }
    setShared(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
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
        className="flex w-full max-w-[480px] flex-col overflow-hidden rounded-xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-igborder px-4 py-2.5">
          {image && !shared ? (
            <button
              type="button"
              onClick={() => setImage(null)}
              aria-label="返回"
            >
              <ArrowLeft size={24} />
            </button>
          ) : (
            <span className="w-6" />
          )}
          <h2 className="text-base font-semibold">
            {shared ? "已分享貼文" : "建立新貼文"}
          </h2>
          {image && !shared ? (
            <button
              type="button"
              onClick={share}
              className="text-sm font-semibold text-igblue hover:text-igblue-hover"
            >
              分享
            </button>
          ) : (
            <span className="w-6" />
          )}
        </div>

        {shared ? (
          <div className="flex flex-col items-center gap-4 px-8 py-14">
            <div className="story-ring flex size-20 items-center justify-center rounded-full">
              <span className="text-4xl">✓</span>
            </div>
            <p className="text-lg">你的貼文已分享。</p>
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-semibold text-igblue"
            >
              完成
            </button>
          </div>
        ) : !image ? (
          <div className="flex flex-col items-center gap-5 px-8 py-16">
            <ImagePlus size={64} strokeWidth={1} />
            <p className="text-lg">將相片拖曳到這裡</p>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) pickFile(f)
              }}
            />
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="rounded-lg bg-igblue px-4 py-1.5 text-sm font-semibold text-white hover:bg-igblue-hover"
            >
              從電腦選擇
            </button>
            <button
              type="button"
              onClick={useRandomImage}
              className="text-sm font-semibold text-igblue"
            >
              或使用隨機示範圖片
            </button>
          </div>
        ) : (
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt="預覽"
              className="aspect-square w-full object-cover"
            />
            <div className="flex items-center gap-3 px-4 pt-3">
              <Avatar
                src={CURRENT_USER.avatar}
                alt={CURRENT_USER.username}
                size={28}
              />
              <span className="text-sm font-semibold">
                {CURRENT_USER.username}
              </span>
            </div>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="撰寫說明文字……"
              rows={3}
              className="w-full resize-none px-4 py-3 text-sm outline-none placeholder:text-iggray"
            />
          </div>
        )}
      </div>
    </div>
  )
}
