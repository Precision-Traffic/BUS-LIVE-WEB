import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface FirstChoiceItem {
  universityId: number;
  universityName: string;
  studentCapacity: number;
  applicantCount: number;
  competitionRate: number;
  averageGpa: number;
  averageLanguageScore: number;
}

export interface GetCompetitorsResponse {
  universityId: number;
  universityName: string;
  firstChoice: FirstChoiceItem[];
  secondChoice: any[];
  thirdChoice: any[];
}

const getCompetitors = async (params: { params?: Record<string, any> }): Promise<GetCompetitorsResponse> => {
  const res = await axiosInstance.get<GetCompetitorsResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetCompetitors = (params?: Record<string, any>) => {
  return useQuery<GetCompetitorsResponse, AxiosError>({
    queryKey: [QueryKeys.applications.getCompetitors, params],
    queryFn: () => getCompetitors({ params }),
  });
};

export default useGetCompetitors;