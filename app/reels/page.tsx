import type { Metadata } from "next"
import { ReelsClient } from "./reels-client"

export const metadata: Metadata = {
  title: "Reels • Instagram Clone",
}

export default function ReelsPage() {
  return <ReelsClient />
}
