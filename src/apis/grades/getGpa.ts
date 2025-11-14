import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetGpaResponse {
  id: number;
  userId: number;
  university: string;
  major: string;
  gpa: number;
  totalGpa: number;
  transcriptUrl: string;
  status: string;
  verifiedAt: string;
  createdAt: string;
}

const getGpa = async (params: { params?: Record<string, any> }): Promise<GetGpaResponse> => {
  const res = await axiosInstance.get<GetGpaResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetGpa = (params?: Record<string, any>) => {
  return useQuery<GetGpaResponse, AxiosError>({
    queryKey: [QueryKeys.grades.getGpa, params],
    queryFn: () => getGpa({ params }),
  });
};

export default useGetGpa;