import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface MarkReadRequest {
  // TODO: Define request type
}

export interface MarkReadResponse {
  roomId: number;
  message: string;
}

const markRead = async (params: { data?: MarkReadRequest }): Promise<MarkReadResponse> => {
  const res = await axiosInstance.put<MarkReadResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useMarkRead = () => {
  return useMutation<MarkReadResponse, AxiosError, MarkReadRequest>({
    mutationFn: (data) => markRead({ data }),
  });
};

export default useMarkRead;