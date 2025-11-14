import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface TranscriptRequest {
  // TODO: Define request type
}

export interface TranscriptResponse {
  url: string;
  message: string;
}

const transcript = async (params: { data?: TranscriptRequest }): Promise<TranscriptResponse> => {
  const res = await axiosInstance.post<TranscriptResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useTranscript = () => {
  return useMutation<TranscriptResponse, AxiosError, TranscriptRequest>({
    mutationFn: (data) => transcript({ data }),
  });
};

export default useTranscript;