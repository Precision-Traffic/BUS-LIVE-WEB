import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { CreatePostRequest, Post } from '@/types/community';
import { communityKeys } from './queryKey';

/**
 * Create Post API Hook
 *
 * 커뮤니티 게시글을 작성하는 API입니다.
 *
 * @example
 * ```tsx
 * const { mutate: createPost, isPending } = useCreatePost();
 *
 * createPost({
 *   boardCode: 'FREE',
 *   title: '새로운 게시글',
 *   content: '게시글 내용입니다.',
 *   images: ['https://example.com/image1.jpg']
 * }, {
 *   onSuccess: (data) => {
 *     console.log('게시글 작성 성공:', data);
 *     router.push(`/community/${data.id}`);
 *   }
 * });
 * ```
 */
export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: communityKeys.createPost(),
    mutationFn: async (data: CreatePostRequest): Promise<Post> => {
      const response = await axiosInstance.post<Post>('/community/posts', data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate posts list to refetch
      queryClient.invalidateQueries({ queryKey: communityKeys.posts() });
    },
  });
};
