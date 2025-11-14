export const boardsKeys = {
  all: ['boards'] as const,
  lists: () => [...boardsKeys.all, 'list'] as const,
  list: (filters: Record<string, any>) => [...boardsKeys.lists(), filters] as const,
};
