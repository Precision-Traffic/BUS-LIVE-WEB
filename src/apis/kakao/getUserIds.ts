import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetUserIdsResponse {
  elements: number[];
  total_count: number;
  before_url: string;
  after_url: string;
}

const getUserIds = async (params: { params?: Record<string, any> }): Promise<GetUserIdsResponse> => {
  const res = await axiosInstance.get<GetUserIdsResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetUserIds = (params?: Record<string, any>) => {
  return useQuery<GetUserIdsResponse, AxiosError>({
    queryKey: [QueryKeys.kakao.getUserIds, params],
    queryFn: () => getUserIds({ params }),
  });
};

export default useGetUserIds;