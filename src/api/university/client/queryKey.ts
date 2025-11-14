export const universityKeys = {
  all: ['university'] as const,
  lists: () => [...universityKeys.all, 'list'] as const,
  list: (filters: Record<string, any>) => [...universityKeys.lists(), filters] as const,
  details: () => [...universityKeys.all, 'detail'] as const,
  detail: (id: number) => [...universityKeys.details(), id] as const,
  search: (keyword: string, filters: Record<string, any>) =>
    [...universityKeys.all, 'search', keyword, filters] as const,
};
