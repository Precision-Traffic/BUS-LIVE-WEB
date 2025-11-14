import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface BlockUserRequest {
  // TODO: Define request type
}

export interface BlockUserResponse {
  id: number;
  userId: number;
  targetUserId: number;
  reason: string;
  blockedAt: string;
  message: string;
}

const blockUser = async (params: { data?: BlockUserRequest }): Promise<BlockUserResponse> => {
  const res = await axiosInstance.post<BlockUserResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useBlockUser = () => {
  return useMutation<BlockUserResponse, AxiosError, BlockUserRequest>({
    mutationFn: (data) => blockUser({ data }),
  });
};

export default useBlockUser;