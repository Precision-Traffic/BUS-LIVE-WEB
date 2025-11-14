import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface MentorsItem {
  id: number;
  userId: number;
  user: User;
  university: string;
  major: string;
  introduction: string;
  experience: string;
  availableSlots: number;
  rating: number;
  reviewCount: number;
}

export interface GetListResponse {
  mentors: MentorsItem[];
  total: number;
  page: number;
  pageSize: number;
}

const getList = async (params: { params?: Record<string, any> }): Promise<GetListResponse> => {
  const res = await axiosInstance.get<GetListResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetList = (params?: Record<string, any>) => {
  return useQuery<GetListResponse, AxiosError>({
    queryKey: [QueryKeys.mentors.getList, params],
    queryFn: () => getList({ params }),
  });
};

export default useGetList;