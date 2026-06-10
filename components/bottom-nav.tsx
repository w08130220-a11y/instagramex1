"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Clapperboard, Compass, Home, Search, SquarePlus } from "lucide-react"
import { CURRENT_USER } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/avatar"
import { CreateModal } from "@/components/create-modal"

export function BottomNav() {
  const pathname = usePathname()
  const [createOpen, setCreateOpen] = useState(false)

  const linkClass = "flex flex-1 items-center justify-center py-2.5"

  return (
    <>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-igborder bg-white md:hidden">
        <Link href="/" className={linkClass} aria-label="首頁">
          <Home size={26} className={cn(pathname === "/" && "stroke-[2.5]")} />
        </Link>
        <Link href="/explore" className={linkClass} aria-label="探索">
          {pathname === "/explore" ? (
            <Compass size={26} className="stroke-[2.5]" />
          ) : (
            <Search size={26} />
          )}
        </Link>
        <button
          type="button"
          className={linkClass}
          aria-label="建立貼文"
          onClick={() => setCreateOpen(true)}
        >
          <SquarePlus size={26} />
        </button>
        <Link href="/reels" className={linkClass} aria-label="Reels">
          <Clapperboard
            size={26}
            className={cn(pathname === "/reels" && "stroke-[2.5]")}
          />
        </Link>
        <Link
          href={`/${CURRENT_USER.username}`}
          className={linkClass}
          aria-label="個人檔案"
        >
          <Avatar
            src={CURRENT_USER.avatar}
            alt={CURRENT_USER.username}
            size={26}
            className={cn(
              pathname === `/${CURRENT_USER.username}` && "ring-2 ring-black"
            )}
          />
        </Link>
      </nav>
      {createOpen && <CreateModal onClose={() => setCreateOpen(false)} />}
    </>
  )
}
