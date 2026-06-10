"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, Send } from "lucide-react"
import { NotificationsPanel } from "@/components/notifications-panel"

export function MobileHeader() {
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-igborder bg-white px-4 py-2 md:hidden">
        <Link href="/" className="ig-logo pt-1 text-[26px] leading-none">
          Instagram
        </Link>
        <div className="flex items-center gap-5">
          <button
            type="button"
            aria-label="通知"
            onClick={() => setNotifOpen(true)}
          >
            <Heart size={24} />
          </button>
          <Link href="/messages" aria-label="訊息">
            <Send size={24} />
          </Link>
        </div>
      </header>
      {notifOpen && <NotificationsPanel onClose={() => setNotifOpen(false)} />}
    </>
  )
}
