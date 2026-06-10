"use client"

import { useEffect } from "react"
import { useIgStore } from "@/lib/store"

/** mount 後才從 localStorage 還原狀態，避免 SSR hydration 不一致 */
export function StoreHydration() {
  useEffect(() => {
    useIgStore.persist.rehydrate()
  }, [])
  return null
}
