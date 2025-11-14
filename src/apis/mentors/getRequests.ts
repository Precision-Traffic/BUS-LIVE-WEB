import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface RequestsItem {
  id: number;
  menteeId: number;
  mentee: Mentee;
  message: string;
  status: string;
  requestedAt: string;
}

export interface GetRequestsResponse {
  requests: RequestsItem[];
  total: number;
}

const getRequests = async (params: { params?: Record<string, any> }): Promise<GetRequestsResponse> => {
  const res = await axiosInstance.get<GetRequestsResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetRequests = (params?: Record<string, any>) => {
  return useQuery<GetRequestsResponse, AxiosError>({
    queryKey: [QueryKeys.mentors.getRequests, params],
    queryFn: () => getRequests({ params }),
  });
};

export default useGetRequests;