import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface LanguageScoresItem {
  type: string;
  score: number;
  testDate: string;
}

export interface GetProfileResponse {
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

const getProfile = async (params: { params?: Record<string, any> }): Promise<GetProfileResponse> => {
  const res = await axiosInstance.get<GetProfileResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetProfile = (params?: Record<string, any>) => {
  return useQuery<GetProfileResponse, AxiosError>({
    queryKey: [QueryKeys.mypage.getProfile, params],
    queryFn: () => getProfile({ params }),
  });
};

export default useGetProfile;