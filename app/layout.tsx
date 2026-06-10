import type { Metadata, Viewport } from "next"
import { Sidebar } from "@/components/sidebar"
import { BottomNav } from "@/components/bottom-nav"
import { StoreHydration } from "@/components/store-hydration"
import "./globals.css"

export const metadata: Metadata = {
  title: "Instagram Clone",
  description: "以 Next.js 復刻的 Instagram Web 版",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body>
        <StoreHydration />
        <Sidebar />
        <main className="min-h-screen pb-12 md:pb-0 md:pl-[72px] xl:pl-[245px]">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
