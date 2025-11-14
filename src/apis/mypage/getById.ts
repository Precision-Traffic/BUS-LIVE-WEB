import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface LanguageScoresItem {
  type: string;
  score: number;
  testDate: string;
}

export interface GetByIdResponse {
  id: number;
  email: string;
  nickname: string;
  profileImage: string;
  bio: string;
  phoneNumber: string;
  university: string;
  major: string;
  gpa: number;
  languageScores: LanguageScoresItem[];
  createdAt: string;
}

const getById = async (params: { params?: Record<string, any> }): Promise<GetByIdResponse> => {
  const res = await axiosInstance.get<GetByIdResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetById = (params?: Record<string, any>) => {
  return useQuery<GetByIdResponse, AxiosError>({
    queryKey: [QueryKeys.mypage.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;