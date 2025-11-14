import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface UpdateRequest {
  // TODO: Define request type
}

export interface UpdateResponse {
  id: number;
  title: string;
  content: string;
  images: string[];
  updatedAt: string;
  message: string;
}

const update = async (params: { data?: UpdateRequest }): Promise<UpdateResponse> => {
  const res = await axiosInstance.put<UpdateResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useUpdate = () => {
  return useMutation<UpdateResponse, AxiosError, UpdateRequest>({
    mutationFn: (data) => update({ data }),
  });
};

export default useUpdate;