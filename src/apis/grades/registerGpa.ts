import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface RegisterGpaRequest {
  // TODO: Define request type
}

export interface RegisterGpaResponse {
  id: number;
  userId: number;
  university: string;
  major: string;
  gpa: number;
  totalGpa: number;
  transcriptUrl: string;
  status: string;
  createdAt: string;
  message: string;
}

const registerGpa = async (params: { data?: RegisterGpaRequest }): Promise<RegisterGpaResponse> => {
  const res = await axiosInstance.post<RegisterGpaResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useRegisterGpa = () => {
  return useMutation<RegisterGpaResponse, AxiosError, RegisterGpaRequest>({
    mutationFn: (data) => registerGpa({ data }),
  });
};

export default useRegisterGpa;