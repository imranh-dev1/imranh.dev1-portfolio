import { useQuery } from "@tanstack/react-query"
import { contentApi } from "@/lib/api/content"

export const contentKeys = { stats: ["content", "stats"] as const }

export function useSiteStats() {
  return useQuery({ queryKey: contentKeys.stats, queryFn: contentApi.stats })
}
