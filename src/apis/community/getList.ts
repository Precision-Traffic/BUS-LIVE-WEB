import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface BoardsItem {
  id: number;
  name: string;
  description: string;
  postCount: number;
  icon: string;
  createdAt: string;
}

export interface GetListResponse {
  boards: BoardsItem[];
  total: number;
}

const getList = async (params: { params?: Record<string, any> }): Promise<GetListResponse> => {
  const res = await axiosInstance.get<GetListResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetList = (params?: Record<string, any>) => {
  return useQuery<GetListResponse, AxiosError>({
    queryKey: [QueryKeys.community.getList, params],
    queryFn: () => getList({ params }),
  });
};

export default useGetList;