import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface EmailVerifyRequest {
  // TODO: Define request type
}

export interface EmailVerifyResponse {
  signupCode: string;
  expiresAt: string;
  message: string;
}

const emailVerify = async (params: { data?: EmailVerifyRequest }): Promise<EmailVerifyResponse> => {
  const res = await axiosInstance.post<EmailVerifyResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useEmailVerify = () => {
  return useMutation<EmailVerifyResponse, AxiosError, EmailVerifyRequest>({
    mutationFn: (data) => emailVerify({ data }),
  });
};

export default useEmailVerify;