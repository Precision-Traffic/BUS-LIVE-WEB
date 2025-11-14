import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { PostListResponse } from '@/types/community';
import { boardsKeys } from './queryKeys';

interface PostListParams {
  page?: number;
  limit?: number;
  boardCode?: string;
}

/**
 * Get Post List API Hook
 *
 * 게시판 글 목록을 조회하는 API입니다.
 *
 * @example
 * ```tsx
 * const { data, isLoading } = useGetPostList({
 *   page: 1,
 *   limit: 20,
 *   boardCode: 'FREE'
 * });
 *
 * if (isLoading) return <div>Loading...</div>;
 *
 * return (
 *   <div>
 *     {data?.posts.map(post => (
 *       <PostCard key={post.id} post={post} />
 *     ))}
 *   </div>
 * );
 * ```
 */
export const useGetPostList = (params: PostListParams = {}) => {
  return useQuery({
    queryKey: boardsKeys.list(params),
    queryFn: async (): Promise<PostListResponse> => {
      const response = await axiosInstance.get<PostListResponse>('/boards', {
        params: {
          page: params.page || 1,
          limit: params.limit || 20,
          boardCode: params.boardCode,
        },
      });
      return response.data;
    },
  });
};
