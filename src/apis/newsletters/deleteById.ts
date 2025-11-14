import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface DeleteByIdRequest {
  // TODO: Define request type
}

export interface DeleteByIdResponse {
  newsletterId: number;
  likeCount: number;
  message: string;
}

const deleteById = async (): Promise<DeleteByIdResponse> => {
  const res = await axiosInstance.delete<DeleteByIdResponse>(
    `{`
  );
  return res.data;
};

const useDeleteById = () => {
  return useMutation<DeleteByIdResponse, AxiosError, DeleteByIdRequest>({
    mutationFn: (data) => deleteById({ data }),
  });
};

export default useDeleteById;