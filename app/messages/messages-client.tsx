"use client"

import { useEffect, useRef, useState } from "react"
import {
  ChevronLeft,
  Info,
  Phone,
  Send,
  SquarePen,
  Video,
} from "lucide-react"
import { CONVERSATIONS, CURRENT_USER, getUser } from "@/lib/data"
import { useIgStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/avatar"

export function MessagesClient() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const myMessages = useIgStore((s) => s.myMessages)
  const sendMessage = useIgStore((s) => s.sendMessage)
  const [draft, setDraft] = useState("")
  const bottomRef = useRef<HTMLDivElement>(null)

  const active = CONVERSATIONS.find((c) => c.id === activeId)
  const activeUser = active ? getUser(active.username) : null
  const activeMessages = active
    ? [...active.messages, ...(myMessages[active.id] ?? [])]
    : []

  useEffect(() => {
    bottomRef.current?.scrollIntoView()
  }, [activeId, activeMessages.length])

  const send = () => {
    const text = draft.trim()
    if (!text || !active) return
    sendMessage(active.id, {
      id: `mm-${Date.now()}`,
      fromMe: true,
      text,
      time: "剛剛",
    })
    setDraft("")
  }

  return (
    <div className="flex h-[calc(100dvh-48px)] md:h-dvh">
      {/* 對話列表 */}
      <div
        className={cn(
          "w-full flex-col border-r border-igborder md:flex md:w-[350px] md:shrink-0",
          active ? "hidden" : "flex"
        )}
      >
        <div className="flex items-center justify-between px-5 pt-6 pb-3">
          <h1 className="text-base font-bold">{CURRENT_USER.username}</h1>
          <SquarePen size={24} aria-label="新訊息" />
        </div>
        <p className="px-5 pb-2 text-base font-semibold">訊息</p>
        <div className="flex-1 overflow-y-auto">
          {CONVERSATIONS.map((conv) => {
            const user = getUser(conv.username)
            if (!user) return null
            const extra = myMessages[conv.id] ?? []
            const last =
              extra.length > 0
                ? extra[extra.length - 1]
                : conv.messages[conv.messages.length - 1]
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => setActiveId(conv.id)}
                className={cn(
                  "flex w-full items-center gap-3 px-5 py-2.5 text-left hover:bg-neutral-50",
                  activeId === conv.id && "bg-neutral-100"
                )}
              >
                <Avatar src={user.avatar} alt={conv.username} size={56} />
                <div className="min-w-0">
                  <p className="text-sm">{user.name}</p>
                  <p className="truncate text-xs text-iggray">
                    {last.fromMe ? "你：" : ""}
                    {last.text} · {last.time}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* 聊天視窗 */}
      {active && activeUser ? (
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 border-b border-igborder px-4 py-3">
            <button
              type="button"
              className="md:hidden"
              aria-label="返回"
              onClick={() => setActiveId(null)}
            >
              <ChevronLeft size={26} />
            </button>
            <Avatar src={activeUser.avatar} alt={active.username} size={36} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{activeUser.name}</p>
              <p className="text-xs text-iggray">{active.username}</p>
            </div>
            <Phone size={24} aria-label="語音通話" />
            <Video size={26} aria-label="視訊通話" />
            <Info size={24} aria-label="詳細資訊" />
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
            <div className="flex flex-col items-center gap-2 py-6">
              <Avatar
                src={activeUser.avatar}
                alt={active.username}
                size={88}
              />
              <p className="font-semibold">{activeUser.name}</p>
              <p className="text-sm text-iggray">
                {active.username} · Instagram
              </p>
            </div>
            {activeMessages.map((m) => (
              <div
                key={m.id}
                className={cn("flex", m.fromMe && "justify-end")}
              >
                <div
                  className={cn(
                    "max-w-[70%] rounded-3xl px-4 py-2 text-sm",
                    m.fromMe ? "bg-igblue text-white" : "bg-neutral-100"
                  )}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="px-4 pb-4">
            <div className="flex items-center gap-2 rounded-full border border-igborder px-4 py-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="傳送訊息……"
                className="min-w-0 flex-1 text-sm outline-none placeholder:text-iggray"
              />
              {draft.trim() && (
                <button
                  type="button"
                  onClick={send}
                  className="text-sm font-semibold text-igblue hover:text-igblue-hover"
                >
                  傳送
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden flex-1 flex-col items-center justify-center gap-3 md:flex">
          <div className="flex size-24 items-center justify-center rounded-full border-2 border-black">
            <Send size={44} className="translate-x-[-2px] translate-y-[2px]" />
          </div>
          <p className="text-xl">你的訊息</p>
          <p className="text-sm text-iggray">傳送私人相片和訊息給朋友或群組</p>
        </div>
      )}
    </div>
  )
}
