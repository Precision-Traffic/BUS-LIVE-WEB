import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface LanguageScoresItem {
  id: number;
  userId: number;
  type: string;
  score: number;
  testDate: string;
  certificateUrl: string;
  status: string;
  verifiedAt: string;
  createdAt: string;
}

export interface GetLanguageResponse {
  languageScores: LanguageScoresItem[];
  total: number;
}

const getLanguage = async (params: { params?: Record<string, any> }): Promise<GetLanguageResponse> => {
  const res = await axiosInstance.get<GetLanguageResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetLanguage = (params?: Record<string, any>) => {
  return useQuery<GetLanguageResponse, AxiosError>({
    queryKey: [QueryKeys.grades.getLanguage, params],
    queryFn: () => getLanguage({ params }),
  });
};

export default useGetLanguage;