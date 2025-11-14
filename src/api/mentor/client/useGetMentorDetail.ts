import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { MentorDetail } from '@/types/mentor';
import { mentorKeys } from './queryKey';

/**
 * Get Mentor Detail API Hook
 *
 * 특정 멘토의 상세 정보를 조회하는 API입니다.
 *
 * @example
 * ```tsx
 * const { data: mentor, isLoading } = useGetMentorDetail(1);
 *
 * if (isLoading) return <div>Loading...</div>;
 *
 * return (
 *   <div>
 *     <h1>{mentor?.name}</h1>
 *     <p>{mentor?.bio}</p>
 *     <p>{mentor?.university.name} - {mentor?.major}</p>
 *   </div>
 * );
 * ```
 */
export const useGetMentorDetail = (mentorId: number) => {
  return useQuery({
    queryKey: mentorKeys.detail(mentorId),
    queryFn: async (): Promise<MentorDetail> => {
      const response = await axiosInstance.get<MentorDetail>(`/mentors/${mentorId}`);
      return response.data;
    },
    enabled: !!mentorId,
  });
};
