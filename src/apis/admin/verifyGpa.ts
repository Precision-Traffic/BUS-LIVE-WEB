import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface VerifyGpaRequest {
  // TODO: Define request type
}

export interface VerifyGpaResponse {
  id: number;
  status: string;
  gpa: number;
  totalGpa: number;
  adminNote: string;
  verifiedAt: string;
  message: string;
}

const verifyGpa = async (params: { data?: VerifyGpaRequest }): Promise<VerifyGpaResponse> => {
  const res = await axiosInstance.put<VerifyGpaResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useVerifyGpa = () => {
  return useMutation<VerifyGpaResponse, AxiosError, VerifyGpaRequest>({
    mutationFn: (data) => verifyGpa({ data }),
  });
};

export default useVerifyGpa;