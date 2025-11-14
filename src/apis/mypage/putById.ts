import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface PutByIdRequest {
  // TODO: Define request type
}

export interface PutByIdResponse {
  id: number;
  email: string;
  nickname: string;
  profileImage: string;
  bio: string;
  phoneNumber: string;
  university: string;
  major: string;
  updatedAt: string;
  message: string;
}

const putById = async (params: { data?: PutByIdRequest }): Promise<PutByIdResponse> => {
  const res = await axiosInstance.put<PutByIdResponse>(
    `{`, params?.data
  );
  return res.data;
};

const usePutById = () => {
  return useMutation<PutByIdResponse, AxiosError, PutByIdRequest>({
    mutationFn: (data) => putById({ data }),
  });
};

export default usePutById;