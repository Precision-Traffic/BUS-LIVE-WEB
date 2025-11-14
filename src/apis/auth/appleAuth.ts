import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface AppleAuthRequest {
  // TODO: Define request type
}

export interface AppleAuthResponse {
  isNewUser: boolean;
  accessToken: string;
  refreshToken: string;
  user: User;
  signupCode: null;
}

const appleAuth = async (params: { data?: AppleAuthRequest }): Promise<AppleAuthResponse> => {
  const res = await axiosInstance.post<AppleAuthResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useAppleAuth = () => {
  return useMutation<AppleAuthResponse, AxiosError, AppleAuthRequest>({
    mutationFn: (data) => appleAuth({ data }),
  });
};

export default useAppleAuth;