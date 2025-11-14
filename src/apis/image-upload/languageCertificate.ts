import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface LanguageCertificateRequest {
  // TODO: Define request type
}

export interface LanguageCertificateResponse {
  url: string;
  message: string;
}

const languageCertificate = async (params: { data?: LanguageCertificateRequest }): Promise<LanguageCertificateResponse> => {
  const res = await axiosInstance.post<LanguageCertificateResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useLanguageCertificate = () => {
  return useMutation<LanguageCertificateResponse, AxiosError, LanguageCertificateRequest>({
    mutationFn: (data) => languageCertificate({ data }),
  });
};

export default useLanguageCertificate;