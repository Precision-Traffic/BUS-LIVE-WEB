import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { UniversityListResponse } from '@/types/university';
import { universityKeys } from './queryKey';

interface SearchParams {
  keyword: string;
  region?: string;
  page?: number;
  limit?: number;
}

/**
 * Search Universities API Hook
 *
 * 대학교를 검색하는 API입니다.
 *
 * @example
 * ```tsx
 * const { data, isLoading } = useGetUniversitySearchByText({
 *   keyword: '서울',
 *   region: 'ASIA',
 *   page: 1,
 *   limit: 20
 * });
 *
 * if (isLoading) return <div>Loading...</div>;
 *
 * return (
 *   <div>
 *     {data?.universities.map(university => (
 *       <UniversityCard key={university.id} university={university} />
 *     ))}
 *   </div>
 * );
 * ```
 */
export const useGetUniversitySearchByText = (params: SearchParams) => {
  return useQuery({
    queryKey: universityKeys.search(params.keyword, {
      region: params.region,
      page: params.page,
      limit: params.limit,
    }),
    queryFn: async (): Promise<UniversityListResponse> => {
      const response = await axiosInstance.get<UniversityListResponse>('/university/search', {
        params: {
          keyword: params.keyword,
          region: params.region,
          page: params.page || 1,
          limit: params.limit || 20,
        },
      });
      return response.data;
    },
    enabled: !!params.keyword,
  });
};
