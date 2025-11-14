import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface ApplicationsItem {
  id: number;
  mentorId: number;
  mentor: Mentor;
  message: string;
  status: string;
  requestedAt: string;
  respondedAt: string;
}

export interface GetMyApplicationsResponse {
  applications: ApplicationsItem[];
  total: number;
}

const getMyApplications = async (params: { params?: Record<string, any> }): Promise<GetMyApplicationsResponse> => {
  const res = await axiosInstance.get<GetMyApplicationsResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetMyApplications = (params?: Record<string, any>) => {
  return useQuery<GetMyApplicationsResponse, AxiosError>({
    queryKey: [QueryKeys.mentors.getMyApplications, params],
    queryFn: () => getMyApplications({ params }),
  });
};

export default useGetMyApplications;