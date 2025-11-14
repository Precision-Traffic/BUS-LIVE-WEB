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

export interface GetByIdResponse {
  myApplications: MyApplicationsItem[];
  competitors: Competitors;
}

const getById = async (params: { params?: Record<string, any> }): Promise<GetByIdResponse> => {
  const res = await axiosInstance.get<GetByIdResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetById = (params?: Record<string, any>) => {
  return useQuery<GetByIdResponse, AxiosError>({
    queryKey: [QueryKeys.applications.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;