import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface CheckNicknameResponse {
  nickname: string;
  isAvailable: boolean;
  message: string;
}

const checkNickname = async (params: { params?: Record<string, any> }): Promise<CheckNicknameResponse> => {
  const res = await axiosInstance.get<CheckNicknameResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useCheckNickname = (params?: Record<string, any>) => {
  return useQuery<CheckNicknameResponse, AxiosError>({
    queryKey: [QueryKeys.users.checkNickname, params],
    queryFn: () => checkNickname({ params }),
  });
};

export default useCheckNickname;