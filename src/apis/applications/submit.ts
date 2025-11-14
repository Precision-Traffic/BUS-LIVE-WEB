import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface SubmitRequest {
  // TODO: Define request type
}

export interface SubmitResponse {
  id: number;
  userId: number;
  universityId: number;
  universityName: string;
  choice: string;
  major: string;
  status: string;
  submittedAt: string;
  message: string;
}

const submit = async (params: { data?: SubmitRequest }): Promise<SubmitResponse> => {
  const res = await axiosInstance.post<SubmitResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useSubmit = () => {
  return useMutation<SubmitResponse, AxiosError, SubmitRequest>({
    mutationFn: (data) => submit({ data }),
  });
};

export default useSubmit;