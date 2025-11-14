import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface KakaoAuthRequest {
  // TODO: Define request type
}

export interface KakaoAuthResponse {
  isNewUser: boolean;
  accessToken: string;
  refreshToken: string;
  user: User;
  signupCode: null;
}

const kakaoAuth = async (params: { data?: KakaoAuthRequest }): Promise<KakaoAuthResponse> => {
  const res = await axiosInstance.post<KakaoAuthResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useKakaoAuth = () => {
  return useMutation<KakaoAuthResponse, AxiosError, KakaoAuthRequest>({
    mutationFn: (data) => kakaoAuth({ data }),
  });
};

export default useKakaoAuth;