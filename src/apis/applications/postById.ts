import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface PostByIdRequest {
  // TODO: Define request type
}

export interface PostByIdResponse {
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

const postById = async (params: { data?: PostByIdRequest }): Promise<PostByIdResponse> => {
  const res = await axiosInstance.post<PostByIdResponse>(
    `{`, params?.data
  );
  return res.data;
};

const usePostById = () => {
  return useMutation<PostByIdResponse, AxiosError, PostByIdRequest>({
    mutationFn: (data) => postById({ data }),
  });
};

export default usePostById;