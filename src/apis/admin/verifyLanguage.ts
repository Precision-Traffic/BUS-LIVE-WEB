import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface VerifyLanguageRequest {
  // TODO: Define request type
}

export interface VerifyLanguageResponse {
  id: number;
  status: string;
  score: number;
  adminNote: string;
  verifiedAt: string;
  message: string;
}

const verifyLanguage = async (params: { data?: VerifyLanguageRequest }): Promise<VerifyLanguageResponse> => {
  const res = await axiosInstance.put<VerifyLanguageResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useVerifyLanguage = () => {
  return useMutation<VerifyLanguageResponse, AxiosError, VerifyLanguageRequest>({
    mutationFn: (data) => verifyLanguage({ data }),
  });
};

export default useVerifyLanguage;