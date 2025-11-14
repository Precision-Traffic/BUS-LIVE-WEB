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

export interface GetByIdResponse {
  languageScores: LanguageScoresItem[];
  total: number;
}

const getById = async (params: { params?: Record<string, any> }): Promise<GetByIdResponse> => {
  const res = await axiosInstance.get<GetByIdResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetById = (params?: Record<string, any>) => {
  return useQuery<GetByIdResponse, AxiosError>({
    queryKey: [QueryKeys.grades.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;