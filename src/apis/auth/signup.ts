import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface SignupRequest {
  // TODO: Define request type
}

export interface SignupResponse {
  id: number;
  email: string;
  nickname: string;
  profileImage: string;
  createdAt: string;
  message: string;
}

const signup = async (params: { data?: SignupRequest }): Promise<SignupResponse> => {
  const res = await axiosInstance.post<SignupResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useSignup = () => {
  return useMutation<SignupResponse, AxiosError, SignupRequest>({
    mutationFn: (data) => signup({ data }),
  });
};

export default useSignup;