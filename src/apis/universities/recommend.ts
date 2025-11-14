import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface RecommendationsItem {
  id: number;
  universityId: number;
  koreanName: string;
  englishName: string;
  region: string;
  country: string;
  logo: string;
  matchScore: number;
  matchReasons: string[];
  competitionRate: number;
  requiredGpa: number;
}

export interface RecommendResponse {
  recommendations: RecommendationsItem[];
  userProfile: UserProfile;
}

const recommend = async (params: { params?: Record<string, any> }): Promise<RecommendResponse> => {
  const res = await axiosInstance.get<RecommendResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useRecommend = (params?: Record<string, any>) => {
  return useQuery<RecommendResponse, AxiosError>({
    queryKey: [QueryKeys.universities.recommend, params],
    queryFn: () => recommend({ params }),
  });
};

export default useRecommend;