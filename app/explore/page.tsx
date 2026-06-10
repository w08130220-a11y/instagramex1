import type { Metadata } from "next"
import { ExploreClient } from "./explore-client"

export const metadata: Metadata = {
  title: "探索 • Instagram Clone",
}

export default function ExplorePage() {
  return <ExploreClient />
}
