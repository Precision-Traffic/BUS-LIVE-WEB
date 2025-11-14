import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetDetailResponse {
  id: number;
  universityId: number;
  koreanName: string;
  englishName: string;
  region: string;
  country: string;
  city: string;
  logo: string;
  description: string;
  tuitionFee: number;
  applicationDeadline: string;
  requiredGpa: number;
  requiredLanguageScore: RequiredLanguageScore;
  majors: string[];
  studentCapacity: number;
  currentApplicants: number;
  competitionRate: number;
  averageGpa: number;
  website: string;
}

const getDetail = async (params: { params?: Record<string, any> }): Promise<GetDetailResponse> => {
  const res = await axiosInstance.get<GetDetailResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetDetail = (params?: Record<string, any>) => {
  return useQuery<GetDetailResponse, AxiosError>({
    queryKey: [QueryKeys.universities.getDetail, params],
    queryFn: () => getDetail({ params }),
  });
};

export default useGetDetail;