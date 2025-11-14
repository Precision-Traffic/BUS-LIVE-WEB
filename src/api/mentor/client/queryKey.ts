export const mentorKeys = {
  all: ['mentors'] as const,
  lists: () => [...mentorKeys.all, 'list'] as const,
  list: (filters: Record<string, any>) => [...mentorKeys.lists(), filters] as const,
  details: () => [...mentorKeys.all, 'detail'] as const,
  detail: (id: number) => [...mentorKeys.details(), id] as const,
};
