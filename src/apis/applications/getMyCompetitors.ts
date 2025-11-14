import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface MyApplicationsItem {
  universityId: number;
  universityName: string;
  choice: string;
  major: string;
  myGpa: number;
  myLanguageScore: number;
}

export interface GetMyCompetitorsResponse {
  myApplications: MyApplicationsItem[];
  competitors: Competitors;
}

const getMyCompetitors = async (params: { params?: Record<string, any> }): Promise<GetMyCompetitorsResponse> => {
  const res = await axiosInstance.get<GetMyCompetitorsResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetMyCompetitors = (params?: Record<string, any>) => {
  return useQuery<GetMyCompetitorsResponse, AxiosError>({
    queryKey: [QueryKeys.applications.getMyCompetitors, params],
    queryFn: () => getMyCompetitors({ params }),
  });
};

export default useGetMyCompetitors;