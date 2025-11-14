import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { MentorListResponse } from '@/types/mentor';
import { mentorKeys } from './queryKey';

interface MentorListParams {
  page?: number;
  limit?: number;
  region?: string;
}

/**
 * Get Mentor List API Hook
 *
 * 멘토 목록을 조회하는 API입니다.
 *
 * @example
 * ```tsx
 * const { data, isLoading } = useGetMentorList({
 *   page: 1,
 *   limit: 20,
 *   region: 'ASIA'
 * });
 *
 * if (isLoading) return <div>Loading...</div>;
 *
 * return (
 *   <div>
 *     {data?.mentors.map(mentor => (
 *       <MentorCard key={mentor.id} mentor={mentor} />
 *     ))}
 *   </div>
 * );
 * ```
 */
export const useGetMentorList = (params: MentorListParams = {}) => {
  return useQuery({
    queryKey: mentorKeys.list(params),
    queryFn: async (): Promise<MentorListResponse> => {
      const response = await axiosInstance.get<MentorListResponse>('/mentors', {
        params: {
          page: params.page || 1,
          limit: params.limit || 20,
          region: params.region,
        },
      });
      return response.data;
    },
  });
};
