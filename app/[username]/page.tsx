import type { Metadata } from "next"
import { getUser } from "@/lib/data"
import { ProfileClient } from "./profile-client"

interface Props {
  params: Promise<{ username: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params
  const user = getUser(decodeURIComponent(username))
  return {
    title: user
      ? `${user.name} (@${user.username}) • Instagram Clone`
      : "Instagram Clone",
  }
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params
  return <ProfileClient username={decodeURIComponent(username)} />
}
