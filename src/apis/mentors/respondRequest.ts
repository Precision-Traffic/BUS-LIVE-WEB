import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface RespondRequestRequest {
  // TODO: Define request type
}

export interface RespondRequestResponse {
  id: number;
  status: string;
  responseMessage: string;
  respondedAt: string;
  message: string;
}

const respondRequest = async (params: { data?: RespondRequestRequest }): Promise<RespondRequestResponse> => {
  const res = await axiosInstance.put<RespondRequestResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useRespondRequest = () => {
  return useMutation<RespondRequestResponse, AxiosError, RespondRequestRequest>({
    mutationFn: (data) => respondRequest({ data }),
  });
};

export default useRespondRequest;