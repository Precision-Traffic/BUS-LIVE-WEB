export const communityKeys = {
  all: ['community'] as const,
  posts: () => [...communityKeys.all, 'posts'] as const,
  postDetail: (postId: number) => [...communityKeys.posts(), postId] as const,
  createPost: () => [...communityKeys.posts(), 'create'] as const,
  updatePost: () => [...communityKeys.posts(), 'update'] as const,
  deletePost: () => [...communityKeys.posts(), 'delete'] as const,
  likePost: () => [...communityKeys.posts(), 'like'] as const,
  comments: () => [...communityKeys.all, 'comments'] as const,
};
