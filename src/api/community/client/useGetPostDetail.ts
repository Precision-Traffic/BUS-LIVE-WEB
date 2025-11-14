import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { PostDetail } from '@/types/community';
import { communityKeys } from './queryKey';

/**
 * Get Post Detail API Hook
 *
 * 특정 게시글의 상세 정보를 조회하는 API입니다.
 *
 * @example
 * ```tsx
 * const { data: post, isLoading } = useGetPostDetail(1);
 *
 * if (isLoading) return <div>Loading...</div>;
 *
 * return (
 *   <div>
 *     <h1>{post?.title}</h1>
 *     <p>{post?.content}</p>
 *   </div>
 * );
 * ```
 */
export const useGetPostDetail = (postId: number) => {
  return useQuery({
    queryKey: communityKeys.postDetail(postId),
    queryFn: async (): Promise<PostDetail> => {
      const response = await axiosInstance.get<PostDetail>(`/community/posts/${postId}`);
      return response.data;
    },
    enabled: !!postId,
  });
};
