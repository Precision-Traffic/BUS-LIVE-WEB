import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface LanguageScoresItem {
  id: number;
  userId: number;
  user: User;
  type: string;
  score: number;
  testDate: string;
  certificateUrl: string;
  status: string;
  createdAt: string;
}

export interface GetLanguageListResponse {
  languageScores: LanguageScoresItem[];
  total: number;
  page: number;
  pageSize: number;
}

const getLanguageList = async (params: { params?: Record<string, any> }): Promise<GetLanguageListResponse> => {
  const res = await axiosInstance.get<GetLanguageListResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetLanguageList = (params?: Record<string, any>) => {
  return useQuery<GetLanguageListResponse, AxiosError>({
    queryKey: [QueryKeys.admin.getLanguageList, params],
    queryFn: () => getLanguageList({ params }),
  });
};

export default useGetLanguageList;