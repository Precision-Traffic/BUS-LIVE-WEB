import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GradesItem {
  id: number;
  userId: number;
  user: User;
  university: string;
  major: string;
  gpa: number;
  totalGpa: number;
  transcriptUrl: string;
  status: string;
  createdAt: string;
}

export interface GetGpaListResponse {
  grades: GradesItem[];
  total: number;
  page: number;
  pageSize: number;
}

const getGpaList = async (params: { params?: Record<string, any> }): Promise<GetGpaListResponse> => {
  const res = await axiosInstance.get<GetGpaListResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetGpaList = (params?: Record<string, any>) => {
  return useQuery<GetGpaListResponse, AxiosError>({
    queryKey: [QueryKeys.admin.getGpaList, params],
    queryFn: () => getGpaList({ params }),
  });
};

export default useGetGpaList;