import { useQuery } from "@tanstack/react-query"
import { skillsApi } from "@/lib/api/skills"

export const skillKeys = { all: ["skills"] as const }

export function useSkills() {
  return useQuery({ queryKey: skillKeys.all, queryFn: skillsApi.list })
}
