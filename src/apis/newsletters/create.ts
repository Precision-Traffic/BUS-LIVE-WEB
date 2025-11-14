import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface CreateRequest {
  // TODO: Define request type
}

export interface CreateResponse {
  id: number;
  title: string;
  content: string;
  thumbnailImage: string;
  authorId: number;
  publishedAt: string;
  message: string;
}

const create = async (params: { data?: CreateRequest }): Promise<CreateResponse> => {
  const res = await axiosInstance.post<CreateResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useCreate = () => {
  return useMutation<CreateResponse, AxiosError, CreateRequest>({
    mutationFn: (data) => create({ data }),
  });
};

export default useCreate;