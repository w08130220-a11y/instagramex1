"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Clapperboard,
  Compass,
  Heart,
  Home,
  Instagram,
  Menu,
  Search,
  Send,
  SquarePlus,
} from "lucide-react"
import { CURRENT_USER } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/avatar"
import { SearchPanel } from "@/components/search-panel"
import { NotificationsPanel } from "@/components/notifications-panel"
import { CreateModal } from "@/components/create-modal"

type Panel = "search" | "notifications" | null

export function Sidebar() {
  const pathname = usePathname()
  const [panel, setPanel] = useState<Panel>(null)
  const [createOpen, setCreateOpen] = useState(false)

  const collapsed = panel !== null

  const togglePanel = (p: Exclude<Panel, null>) =>
    setPanel((cur) => (cur === p ? null : p))

  const closePanel = () => setPanel(null)

  const items = [
    {
      label: "首頁",
      icon: Home,
      href: "/",
      active: pathname === "/",
    },
    {
      label: "搜尋",
      icon: Search,
      onClick: () => togglePanel("search"),
      active: panel === "search",
    },
    {
      label: "探索",
      icon: Compass,
      href: "/explore",
      active: pathname === "/explore",
    },
    {
      label: "Reels",
      icon: Clapperboard,
      href: "/reels",
      active: pathname === "/reels",
    },
    {
      label: "訊息",
      icon: Send,
      href: "/messages",
      active: pathname === "/messages",
    },
    {
      label: "通知",
      icon: Heart,
      onClick: () => togglePanel("notifications"),
      active: panel === "notifications",
    },
    {
      label: "建立",
      icon: SquarePlus,
      onClick: () => {
        closePanel()
        setCreateOpen(true)
      },
      active: false,
    },
  ]

  return (
    <>
      <nav
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-igborder bg-white px-3 pt-2 pb-5 md:flex",
          collapsed ? "w-[72px]" : "w-[72px] xl:w-[245px]"
        )}
      >
        <Link
          href="/"
          onClick={closePanel}
          className="flex h-[73px] items-center px-3"
          aria-label="Instagram 首頁"
        >
          <Instagram
            size={26}
            className={cn("shrink-0", !collapsed && "xl:hidden")}
          />
          {!collapsed && (
            <span className="ig-logo hidden pt-1 text-[28px] leading-none xl:block">
              Instagram
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col gap-1">
          {items.map((item) => {
            const content = (
              <>
                <item.icon
                  size={26}
                  className={cn(
                    "shrink-0 transition-transform group-hover:scale-105",
                    item.active && "stroke-[2.5]"
                  )}
                />
                <span
                  className={cn(
                    "hidden text-[15px]",
                    !collapsed && "xl:block",
                    item.active && "font-bold"
                  )}
                >
                  {item.label}
                </span>
              </>
            )
            const itemClass =
              "group flex w-full items-center gap-4 rounded-lg p-3 transition-colors hover:bg-neutral-100"

            return item.href ? (
              <Link
                key={item.label}
                href={item.href}
                className={itemClass}
                onClick={closePanel}
              >
                {content}
              </Link>
            ) : (
              <button
                key={item.label}
                type="button"
                className={itemClass}
                onClick={item.onClick}
              >
                {content}
              </button>
            )
          })}

          <Link
            href={`/${CURRENT_USER.username}`}
            onClick={closePanel}
            className="group flex w-full items-center gap-4 rounded-lg p-3 transition-colors hover:bg-neutral-100"
          >
            <Avatar
              src={CURRENT_USER.avatar}
              alt={CURRENT_USER.username}
              size={26}
              className={cn(
                "shrink-0",
                pathname === `/${CURRENT_USER.username}` &&
                  "ring-2 ring-black"
              )}
            />
            <span
              className={cn(
                "hidden text-[15px]",
                !collapsed && "xl:block",
                pathname === `/${CURRENT_USER.username}` && "font-bold"
              )}
            >
              個人檔案
            </span>
          </Link>
        </div>

        <button
          type="button"
          className="group flex w-full items-center gap-4 rounded-lg p-3 transition-colors hover:bg-neutral-100"
        >
          <Menu size={26} className="shrink-0" />
          <span className={cn("hidden text-[15px]", !collapsed && "xl:block")}>
            更多
          </span>
        </button>
      </nav>

      {panel === "search" && <SearchPanel onClose={closePanel} />}
      {panel === "notifications" && <NotificationsPanel onClose={closePanel} />}
      {createOpen && <CreateModal onClose={() => setCreateOpen(false)} />}
    </>
  )
}
