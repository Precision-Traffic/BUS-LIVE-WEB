import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface RegisterLanguageRequest {
  // TODO: Define request type
}

export interface RegisterLanguageResponse {
  id: number;
  userId: number;
  type: string;
  score: number;
  testDate: string;
  certificateUrl: string;
  status: string;
  createdAt: string;
  message: string;
}

const registerLanguage = async (params: { data?: RegisterLanguageRequest }): Promise<RegisterLanguageResponse> => {
  const res = await axiosInstance.post<RegisterLanguageResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useRegisterLanguage = () => {
  return useMutation<RegisterLanguageResponse, AxiosError, RegisterLanguageRequest>({
    mutationFn: (data) => registerLanguage({ data }),
  });
};

export default useRegisterLanguage;