import type { Metadata } from "next"
import { MessagesClient } from "./messages-client"

export const metadata: Metadata = {
  title: "訊息 • Instagram Clone",
}

export default function MessagesPage() {
  return <MessagesClient />
}
