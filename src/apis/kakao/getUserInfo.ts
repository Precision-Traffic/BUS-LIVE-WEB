import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetUserInfoResponse {
  id: number;
  connected_at: string;
  kakao_account: KakaoAccount;
}

const getUserInfo = async (params: { params?: Record<string, any> }): Promise<GetUserInfoResponse> => {
  const res = await axiosInstance.get<GetUserInfoResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetUserInfo = (params?: Record<string, any>) => {
  return useQuery<GetUserInfoResponse, AxiosError>({
    queryKey: [QueryKeys.kakao.getUserInfo, params],
    queryFn: () => getUserInfo({ params }),
  });
};

export default useGetUserInfo;