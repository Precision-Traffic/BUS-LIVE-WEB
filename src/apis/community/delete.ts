import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface DeleteRequest {
  // TODO: Define request type
}

export interface DeleteResponse {
  message: string;
  deletedAt: string;
}

const delete = async (): Promise<DeleteResponse> => {
  const res = await axiosInstance.delete<DeleteResponse>(
    `{`
  );
  return res.data;
};

const useDelete = () => {
  return useMutation<DeleteResponse, AxiosError, DeleteRequest>({
    mutationFn: (data) => delete({ data }),
  });
};

export default useDelete;