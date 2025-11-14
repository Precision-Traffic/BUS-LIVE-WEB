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

export interface GetByIdResponse {
  blockedUsers: BlockedUsersItem[];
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
    queryKey: [QueryKeys.users.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;