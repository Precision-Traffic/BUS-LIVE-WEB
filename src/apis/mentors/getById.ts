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

export interface GetByIdResponse {
  requests: RequestsItem[];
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
    queryKey: [QueryKeys.mentors.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;