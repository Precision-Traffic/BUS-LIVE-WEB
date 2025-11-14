import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface BlockedUsersItem {
  id: number;
  targetUser: TargetUser;
  reason: string;
  blockedAt: string;
}

export interface GetBlockedListResponse {
  blockedUsers: BlockedUsersItem[];
  total: number;
}

const getBlockedList = async (params: { params?: Record<string, any> }): Promise<GetBlockedListResponse> => {
  const res = await axiosInstance.get<GetBlockedListResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetBlockedList = (params?: Record<string, any>) => {
  return useQuery<GetBlockedListResponse, AxiosError>({
    queryKey: [QueryKeys.users.getBlockedList, params],
    queryFn: () => getBlockedList({ params }),
  });
};

export default useGetBlockedList;