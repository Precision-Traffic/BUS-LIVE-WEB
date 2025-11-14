import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { UniversityDetail } from '@/types/university';
import { universityKeys } from './queryKey';

/**
 * Get University Detail API Hook
 *
 * 특정 대학교의 상세 정보를 조회하는 API입니다.
 *
 * @example
 * ```tsx
 * const { data: university, isLoading } = useGetUniversityDetail(1);
 *
 * if (isLoading) return <div>Loading...</div>;
 *
 * return (
 *   <div>
 *     <h1>{university?.name}</h1>
 *     <p>{university?.description}</p>
 *     <p>Ranking: {university?.ranking}</p>
 *   </div>
 * );
 * ```
 */
export const useGetUniversityDetail = (universityId: number) => {
  return useQuery({
    queryKey: universityKeys.detail(universityId),
    queryFn: async (): Promise<UniversityDetail> => {
      const response = await axiosInstance.get<UniversityDetail>(`/university/${universityId}`);
      return response.data;
    },
    enabled: !!universityId,
  });
};
