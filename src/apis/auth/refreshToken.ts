import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface RefreshTokenRequest {
  // TODO: Define request type
}

export interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: number;
}

const refreshToken = async (params: { data?: RefreshTokenRequest }): Promise<RefreshTokenResponse> => {
  const res = await axiosInstance.post<RefreshTokenResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useRefreshToken = () => {
  return useMutation<RefreshTokenResponse, AxiosError, RefreshTokenRequest>({
    mutationFn: (data) => refreshToken({ data }),
  });
};

export default useRefreshToken;