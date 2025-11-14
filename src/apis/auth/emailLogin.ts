import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface EmailLoginRequest {
  // TODO: Define request type
}

export interface EmailLoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}

const emailLogin = async (params: { data?: EmailLoginRequest }): Promise<EmailLoginResponse> => {
  const res = await axiosInstance.post<EmailLoginResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useEmailLogin = () => {
  return useMutation<EmailLoginResponse, AxiosError, EmailLoginRequest>({
    mutationFn: (data) => emailLogin({ data }),
  });
};

export default useEmailLogin;