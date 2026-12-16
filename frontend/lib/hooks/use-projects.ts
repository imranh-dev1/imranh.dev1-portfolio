import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { projectsApi, type CreateProjectPayload } from "@/lib/api/projects"

export const projectKeys = {
  all: ["projects"] as const,
  public: ["projects", "public"] as const,
}

export function useProjects() {
  return useQuery({ queryKey: projectKeys.public, queryFn: projectsApi.listPublic })
}

export function useAdminProjects() {
  return useQuery({ queryKey: projectKeys.all, queryFn: projectsApi.listAll })
}

export function useCreateProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: Partial<CreateProjectPayload>) => projectsApi.create(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectKeys.all })
      qc.invalidateQueries({ queryKey: projectKeys.public })
    },
  })
}

export function useUpdateProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<CreateProjectPayload> }) =>
      projectsApi.update(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectKeys.all })
      qc.invalidateQueries({ queryKey: projectKeys.public })
    },
  })
}

export function useDeleteProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => projectsApi.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectKeys.all })
      qc.invalidateQueries({ queryKey: projectKeys.public })
    },
  })
}
