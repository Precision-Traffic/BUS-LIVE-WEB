import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface ApplyRequest {
  // TODO: Define request type
}

export interface ApplyResponse {
  id: number;
  mentorId: number;
  menteeId: number;
  message: string;
  status: string;
  requestedAt: string;
}

const apply = async (params: { data?: ApplyRequest }): Promise<ApplyResponse> => {
  const res = await axiosInstance.post<ApplyResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useApply = () => {
  return useMutation<ApplyResponse, AxiosError, ApplyRequest>({
    mutationFn: (data) => apply({ data }),
  });
};

export default useApply;