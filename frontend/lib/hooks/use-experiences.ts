import { useQuery } from "@tanstack/react-query"
import { experiencesApi } from "@/lib/api/experiences"

export const experienceKeys = { all: ["experiences"] as const }

export function useExperiences() {
  return useQuery({ queryKey: experienceKeys.all, queryFn: experiencesApi.list })
}
